from django.urls import path
from workspace import views

urlpatterns = [
    path("api/session/",views.session),
    path("api/sign-in/",views.sign_in),
    path("api/sign-out/",views.sign_out),
    path("api/applications/<str:application_id>/",views.application),
]
