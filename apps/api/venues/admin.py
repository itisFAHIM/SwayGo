from django.contrib import admin

from .models import Venue


@admin.register(Venue)
class VenueAdmin(admin.ModelAdmin):
    list_display = ["name", "category", "area", "is_verified", "is_active"]
    list_filter = ["category", "area", "is_verified", "is_active"]
    search_fields = ["name", "area", "address"]
