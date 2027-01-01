from django.db import models


class Venue(models.Model):
    class Category(models.TextChoices):
        CAFE = "cafe", "Cafe"
        RESTAURANT = "restaurant", "Restaurant"
        DESSERT = "dessert", "Dessert"
        ROOFTOP = "rooftop", "Rooftop"
        HANGOUT = "hangout", "Hangout"

    name = models.CharField(max_length=160)
    category = models.CharField(max_length=32, choices=Category.choices)
    area = models.CharField(max_length=120, db_index=True)
    address = models.CharField(max_length=255, blank=True)
    latitude = models.DecimalField(max_digits=9, decimal_places=6)
    longitude = models.DecimalField(max_digits=9, decimal_places=6)
    description = models.TextField(blank=True)
    phone = models.CharField(max_length=32, blank=True)
    website_url = models.URLField(blank=True)
    is_active = models.BooleanField(default=True, db_index=True)
    is_verified = models.BooleanField(default=False, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["name"]
        indexes = [
            models.Index(fields=["area", "category"]),
            models.Index(fields=["is_active", "is_verified"]),
        ]

    def __str__(self) -> str:
        return self.name
