import json
from pathlib import Path
from django.contrib.auth import get_user_model
from django.test import TestCase, override_settings
from django.urls import reverse
from .models import Application
from .preview import scope
from .validation import validate
from django.db import transaction

@override_settings(ORQEVIA_WORKSPACE_PREVIEW=True, EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend")
class PortableApplicationTests(TestCase):
    def test_shared_javascript_fixture_matches_django_export(self):
        fixture_path = Path(__file__).resolve().parents[2] / "tests" / "fixtures" / "orqevia-portable-inventory-v1.json"
        fixture = json.loads(fixture_path.read_text(encoding="utf-8"))
        payload = validate(fixture)
        self.assertEqual(payload, {"spec": fixture["spec"], "records": fixture["records"]})
        user = get_user_model().objects.create_user(username="portable-fixture")
        self.client.force_login(user)
        with transaction.atomic():
            scope(user)
            Application.objects.create(owner_id=user.pk, application_id="portable-fixture", payload=payload)
        response = self.client.get(reverse("oq-preview-export", args=["portable-fixture"]), secure=True)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), fixture)
        self.assertNotIn("owner_id", response.json())
