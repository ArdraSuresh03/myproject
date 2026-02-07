# from django.urls import path
# from . import views

# urlpatterns = [
#     path("", views.concert_list, name="concert_list"),
#     path("add/", views.concert_create, name="concert_add"),
#     path("edit/<int:id>/", views.concert_update, name="concert_edit"),
#     path("delete/<int:id>/", views.concert_delete, name="concert_delete"),
# ]


from django.urls import path
from . import views

urlpatterns = [
    path("dashboard/concerts/", views.concert_list, name="concert_list"),
    path("dashboard/concerts/add/", views.concert_create, name="concert_add"),
    path("dashboard/concerts/<int:id>/edit/", views.concert_update, name="concert_edit"),
    path("dashboard/concerts/<int:id>/delete/", views.concert_delete, name="concert_delete"),

]
