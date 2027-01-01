# Architecture overview

## Clients

- `apps/mobile`: React Native + Expo + TypeScript for consumers.
- `apps/web`: Next.js + TypeScript for merchant and admin workflows.
- `packages/contracts`: shared request/response types and enums.

## API

`apps/api` will be a Django + Django REST Framework modular monolith. Planned modules:

- accounts
- venues
- discovery
- status_reports
- businesses
- offers
- moderation
- rewards

## Data

Production will use PostgreSQL with PostGIS for venue coordinates and radius/map-bound queries. The current local API uses SQLite with indexed latitude/longitude decimal fields so the first domain/API slice can run without infrastructure. Redis and Celery will be added for status expiry, aggregation refresh, notifications, and media processing.

## Core rule

`StatusReport` is immutable. `VenueStatus` is a derived projection that can be recalculated from reports, merchant updates, freshness windows, quality signals, and moderation state.

## API conventions

- Version prefix: `/api/v1/`
- Server-side validation on every write
- Pagination on collections
- Object-level authorization
- Consistent error format
- OpenAPI documentation

