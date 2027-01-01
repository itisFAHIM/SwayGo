from rest_framework.test import APITestCase

from .models import Venue


class VenueApiTests(APITestCase):
    def setUp(self):
        self.venue = Venue.objects.create(
            name="Test Cafe",
            category=Venue.Category.CAFE,
            area="Dhanmondi",
            latitude="23.7465",
            longitude="90.3760",
            is_active=True,
            is_verified=True,
        )

    def test_health_endpoint(self):
        response = self.client.get("/api/v1/health/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["status"], "ok")

    def test_venue_list_returns_active_venues(self):
        response = self.client.get("/api/v1/venues/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["count"], 1)
        self.assertEqual(response.json()["results"][0]["name"], "Test Cafe")

    def test_venue_list_can_filter_by_area(self):
        response = self.client.get("/api/v1/venues/?area=Gulshan")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["count"], 0)
