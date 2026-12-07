"""Synthetic workspace lifecycle; all row access uses the authenticated owner."""
import copy
import re
import uuid
from django import forms
from django.db import transaction
from django.http import Http404, JsonResponse
from django.shortcuts import redirect
from django.views.decorators.cache import never_cache
from django.views.decorators.http import require_http_methods
from .models import Application
from .preview import enabled, scope, screen, CreateForm, LABELS
from .validation import validate

MAX_REVISION = 9007199254740991

class LifecycleForm(forms.Form):
    action = forms.ChoiceField(choices=[("rename","Rename"),("duplicate","Duplicate"),("delete","Delete")], widget=forms.HiddenInput)
    generation = forms.UUIDField(widget=forms.HiddenInput)
    revision = forms.IntegerField(min_value=1, max_value=MAX_REVISION, widget=forms.HiddenInput)
    title = forms.CharField(max_length=80, required=False)

    def clean(self):
        data = super().clean()
        if data.get("action") in ("rename","duplicate"):
            title = CreateForm({"title":data.get("title",""),"template":"tasks"})
            if not title.is_valid():
                self.add_error("title", "Enter a valid application title.")
            else:
                data["title"] = title.cleaned_data["title"]
        return data

def owned(request, application_id, lock=False):
    if not re.fullmatch(r"[A-Za-z0-9_-]{1,80}", application_id):
        raise Http404
    scope(request.user)
    rows = Application.objects.filter(owner_id=request.user.pk, application_id=application_id)
    if lock:
        rows = rows.select_for_update()
    row = rows.first()
    if row is None:
        raise Http404
    return row

def detail_screen(request, row, status=200, message=None):
    initial = {"generation":str(row.generation), "revision":row.revision, "title":row.payload["spec"]["title"]}
    forms_by_action = {action:LifecycleForm(initial={**initial,"action":action},prefix=action) for action in ("rename","duplicate","delete")}
    response = screen(request, "application", application=row, title=row.payload["spec"]["title"],
                      template_name=LABELS[row.payload["spec"]["template"]],
                      record_count=len(row.payload["records"]), message=message,
                      rename_form=forms_by_action["rename"], duplicate_form=forms_by_action["duplicate"],
                      delete_form=forms_by_action["delete"])
    response.status_code = status
    return response

@never_cache
@require_http_methods(["GET","POST"])
def detail(request, application_id):
    enabled()
    if not request.user.is_authenticated:
        return redirect("oq-preview-login")
    with transaction.atomic():
        row = owned(request, application_id, lock=request.method == "POST")
        if request.method == "GET":
            return detail_screen(request,row)
        action = request.POST.get("operation")
        if action not in ("rename","duplicate","delete"):
            return detail_screen(request,row,400,"Invalid action.")
        form = LifecycleForm(request.POST,prefix=action)
        if not form.is_valid() or form.cleaned_data["action"] != action:
            return detail_screen(request,row,400,"Invalid application action. Check the title and try again.")
        data = form.cleaned_data
        if row.generation != data["generation"] or row.revision != data["revision"]:
            return detail_screen(request,row,409,"This application changed. Review the current revision and try again.")
        if action == "delete":
            if request.POST.get("confirm_delete") != "yes":
                return detail_screen(request,row,400,"Confirm deletion before continuing.")
            row.delete()
            return redirect("oq-preview-home")
        payload = copy.deepcopy(row.payload)
        payload["spec"]["title"] = data["title"]
        payload = validate(payload)
        if action == "duplicate":
            duplicate = Application.objects.create(owner_id=request.user.pk, application_id=uuid.uuid4().hex, payload=payload)
            return redirect("oq-preview-detail",application_id=duplicate.application_id)
        if row.revision >= MAX_REVISION:
            return detail_screen(request,row,409,"Revision limit reached. Duplicate the application to continue.")
        row.payload = payload
        row.revision += 1
        row.save(update_fields=["payload","revision"])
        return redirect("oq-preview-detail",application_id=row.application_id)

@never_cache
@require_http_methods(["GET"])
def export(request, application_id):
    enabled()
    if not request.user.is_authenticated:
        return redirect("oq-preview-login")
    with transaction.atomic():
        row = owned(request,application_id)
        response = JsonResponse({"format":"orqevia-application-v1","application":validate(row.payload)},json_dumps_params={"ensure_ascii":False})
        response["Content-Disposition"] = 'attachment; filename="orqevia-application.json"'
        response["X-Content-Type-Options"] = "nosniff"
        return response
