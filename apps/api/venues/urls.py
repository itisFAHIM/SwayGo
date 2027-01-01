from django.urls import path

from .views import HealthView, VenueDetailView, VenueListView


urlpatterns = [
    path("health/", HealthView.as_view(), name="health"),
    path("venues/", VenueListView.as_view(), name="venue-list"),
    path("venues/<int:pk>/", VenueDetailView.as_view(), name="venue-detail"),
]
