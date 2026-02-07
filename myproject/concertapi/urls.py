from django.urls import path
from .views import (
    # AUTH
    signup,
    login,

    # USER APIs
    list_products,
    concert_detail,
    book_concert,
    my_bookings,

    # ADMIN APIs
    admin_all_bookings,
    admin_add_concert,
    admin_update_concert,
    admin_delete_concert,
)

urlpatterns = [
    # ================= AUTH =================
    path("signup/", signup),
    path("login/", login),

    # ================= USER =================
    path("products/", list_products),
    path("products/<int:pk>/", concert_detail),
    path("book/", book_concert),
    path("my-bookings/", my_bookings),

    # ================= ADMIN =================
    path("admin/bookings/", admin_all_bookings),
    path("admin/concert/add/", admin_add_concert),
    path("admin/concert/<int:pk>/update/", admin_update_concert),
    path("admin/concert/<int:pk>/delete/", admin_delete_concert),
]
