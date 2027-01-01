# SWAYGO

**Discover. Connect. Go.**

SWAYGO is a Dhaka-first venue discovery platform that helps people find cafes, restaurants, dessert shops, rooftops, and hangout destinations with useful, recent information about current venue conditions.

## MVP promise

Users should be able to answer: **“Is this a good place for me to go right now?”**

The first vertical slice is:

1. Select an area.
2. Discover nearby venues.
3. Open a venue profile.
4. See recent crowd, seating, and noise information.
5. Save the venue or submit a quick update.

## Repository layout

```text
apps/mobile       React Native + Expo consumer app
apps/web          Next.js merchant and admin dashboard
apps/api          Django REST API
packages/contracts Shared TypeScript API contracts
docs              Product and engineering decisions
```

## Local development

The project is being built as a modular monolith. The API owns business rules, permissions, status aggregation, and data freshness. The clients consume versioned REST endpoints under `/api/v1/`.

See [docs/product/mvp.md](docs/product/mvp.md) and [docs/architecture/overview.md](docs/architecture/overview.md) before adding new scope.

