from django.urls import path
from . import views

urlpatterns = [
    path("menu/", views.menu_list, name="menu-list"),
    path("menu/<int:item_id>/", views.menu_detail, name="menu-detail"),
]