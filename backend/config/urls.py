# Standard Module
import os

# Local Module
from django.conf import settings
from django.contrib import admin
from django.urls import include, path


urlpatterns = [
    path(f"masak-masak-{settings.ADMIN_POSTFIX}/", admin.site.urls),
    path("masak-masak/", include("masak_masak.urls")),
    path("unicorn/", include("django_unicorn.urls")),
]
