from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path("admin/", admin.site.urls),

    # HTML pages (concert list, add, edit, delete)
    path("", include("myapp.urls")),

    # Auth APIs (login / signup)
    path("concertapi/", include("concertapi.urls")),
]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
