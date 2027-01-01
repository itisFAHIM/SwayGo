# SWAYGO MVP

## Product principle

SWAYGO is not a static venue directory. Its value comes from trustworthy, recent venue information.

## Initial scope

- One Dhaka pilot neighbourhood selected through interviews and observation.
- Consumer discovery through list and map views.
- Search by venue, area, and category.
- Filters for category, distance/area, crowd, seating, noise, facilities, and open/closed where reliable.
- Venue details with source and timestamp for current status.
- Saved venues.
- Quick community status reports.
- Merchant claims and quick status updates.
- Admin review for venues, claims, reports, and duplicates.

## Status vocabulary

| Dimension | Values |
| --- | --- |
| Crowd | Quiet, Moderate, Busy, Packed, Unknown |
| Seating | Plenty, Limited, Full, Unknown |
| Noise | Quiet, Moderate, Loud, Unknown |
| Facilities | Available, Limited, Unavailable, Unknown |

## Trust rules

- Status reports are immutable historical events.
- Current status is derived from recent reports and source quality.
- Every current status shows timestamp, source, freshness, and confidence.
- Expired information is never presented as live truth.
- Public reports never expose the reporter's identity or exact location.

## Explicitly deferred

Payments, venue booking, direct messaging, public social networking, video stories, AI chat, complex machine learning recommendations, background location tracking, and microservices.

