from django.db.models import QuerySet
from rest_framework import generics
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Venue
from .serializers import VenueSerializer


class HealthView(APIView):
    authentication_classes = []
    permission_classes = []

    def get(self, request):
        return Response({"status": "ok", "service": "swaygo-api"})


class VenueListView(generics.ListAPIView):
    serializer_class = VenueSerializer
    search_fields = ["name", "area", "category", "address"]
    filterset_fields = ["area", "category", "is_verified"]
    ordering_fields = ["name", "created_at", "updated_at"]

    def get_queryset(self) -> QuerySet[Venue]:
        return Venue.objects.filter(is_active=True)


class VenueDetailView(generics.RetrieveAPIView):
    serializer_class = VenueSerializer

    def get_queryset(self) -> QuerySet[Venue]:
        return Venue.objects.filter(is_active=True)
