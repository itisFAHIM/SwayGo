from rest_framework import serializers

from .models import Venue


class VenueSerializer(serializers.ModelSerializer):
    class Meta:
        model = Venue
        fields = [
            "id",
            "name",
            "category",
            "area",
            "address",
            "latitude",
            "longitude",
            "description",
            "phone",
            "website_url",
            "is_verified",
        ]
        read_only_fields = ["id", "is_verified"]
