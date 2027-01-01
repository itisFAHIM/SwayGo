from django.core.management.base import BaseCommand

from venues.models import Venue


SEED_VENUES = [
    {
        "name": "Pilot Coffee House",
        "category": Venue.Category.CAFE,
        "area": "Dhanmondi",
        "address": "Road 8A, Dhanmondi, Dhaka",
        "latitude": "23.7465",
        "longitude": "90.3760",
        "description": "Seed venue for local development and API testing.",
        "is_verified": False,
    },
    {
        "name": "Pilot Dessert Studio",
        "category": Venue.Category.DESSERT,
        "area": "Dhanmondi",
        "address": "Road 27, Dhanmondi, Dhaka",
        "latitude": "23.7524",
        "longitude": "90.3712",
        "description": "Seed venue for local development and API testing.",
        "is_verified": False,
    },
]


class Command(BaseCommand):
    help = "Create the initial SWAYGO development venues."

    def handle(self, *args, **options):
        created_count = 0
        for venue_data in SEED_VENUES:
            _, created = Venue.objects.update_or_create(
                name=venue_data["name"],
                area=venue_data["area"],
                defaults=venue_data,
            )
            created_count += int(created)

        self.stdout.write(
            self.style.SUCCESS(f"Seed complete: {created_count} new venues, {len(SEED_VENUES)} total seed records.")
        )
