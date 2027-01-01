# SWAYGO API

Django REST Framework API for authentication, venue discovery, status reports, merchant tools, and moderation.

## Run locally

```powershell
cd apps/api
..\..\.venv\Scripts\python.exe manage.py migrate
..\..\.venv\Scripts\python.exe manage.py seed_venues
..\..\.venv\Scripts\python.exe manage.py runserver
```

The local default database is SQLite so the API can be started without infrastructure. Set `DATABASE_URL` to a PostgreSQL connection string when running the production-shaped stack.

The venue model currently stores latitude and longitude as indexed decimal fields. The API boundary is intentionally ready for a PostGIS point migration once the local Docker database is introduced.

