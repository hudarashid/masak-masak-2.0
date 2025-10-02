from django.urls import path
from .api_v1 import api


urlpatterns = [
    # path('', views.index, name='index'),
    path("v1/", api.urls),
]
