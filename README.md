# AppMarket

Docker stack: **nginx** → **Next.js** (UI) + **Laravel** (API / Filament), **PostgreSQL**, **Redis**, **RabbitMQ**, **Meilisearch**, **Horizon** (worker + scheduler). Media: **Cloudflare R2** (S3-compatible, outside Compose).

## Project layout

```
AppMarket/
├── backend/          Laravel 13, Filament, Scout, API, Horizon
├── frontend/         Next.js App Router (categories, search, header flyout)
├── nginx/            Routing: /api → PHP-FPM, / → Next.js
├── docker-compose.yml
└── docker-compose.override.yml   # local dev (gitignored): Dockerfile.dev, bind mounts, ports
```

| Path | Role |
|------|------|
| `frontend/components/navigation/HeaderSearchButton.tsx` | Header search flyout (client) |
| `frontend/app/search/` | Full-page search (`?q=`) |
| `frontend/services/api/` | `resolveApiBase()` — server vs browser API URL |
| `backend/routes/api.php` | Public JSON API |
| `backend/phpunit.xml` | Tests → **`appmarket_test`** only |

## Prerequisites

- Docker Compose v2
- Laravel in `backend` (`composer install`, `backend/.env`)
- Next.js in `frontend` (`frontend/.env.local`); prod build uses `output: 'standalone'` in `next.config.ts`

## Setup

```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

1. Root `.env` — Postgres, RabbitMQ, Meilisearch keys (`POSTGRES_*`, `MEILI_MASTER_KEY`).
2. `backend/.env` — `APP_KEY` (`php artisan key:generate` in container), `DB_*`, `AWS_*` for R2, `SCOUT_DRIVER=meilisearch`, `MEILISEARCH_*`.
3. `MEILISEARCH_KEY` in `backend/.env` must match `MEILI_MASTER_KEY` in root `.env`.
4. **Test database** (once on Postgres):

   ```sql
   CREATE DATABASE appmarket_test OWNER appmarket_user;
   ```

5. Seed dev data (optional):

   ```bash
   docker compose exec backend php artisan migrate --force
   docker compose exec backend php artisan db:seed
   docker compose exec backend php artisan scout:import "App\Models\Category"
   ```

## Run (local dev)

Use `docker-compose.override.yml` (bind mounts, `Dockerfile.dev`, host ports `5432`, `7700`, …). If missing, recreate from your team template or copy the dev services block from an existing machine.

```bash
docker compose up -d --build
```

| URL | What |
|-----|------|
| http://localhost | Site (Next via nginx) |
| http://localhost/api/… | Laravel API |
| http://localhost/admin | Filament (if configured) |
| http://localhost/search?q=… | Search results page |
| http://localhost:15672 | RabbitMQ management |
| http://localhost:7700 | Meilisearch (dev only) |

**Postgres from host (DataGrip):** `localhost:5432`, database `appmarket` or `appmarket_test` — not hostname `postgres` (that name works only inside Docker).

## Run (production / server)

```bash
docker compose -f docker-compose.yml up -d --build
docker compose exec backend php artisan migrate --force
```

No override file: prod `Dockerfile` images, no source bind mounts. Do not expose Meilisearch/RabbitMQ UI publicly.

## API (examples)

Base: `http://localhost/api` (browser/Postman) or `http://nginx/api` (from `frontend` / `backend` containers).

| Method | Path | Description |
|--------|------|-------------|
| GET | `/categories` | All categories |
| GET | `/{slug}` | One category (e.g. `/mac`) |
| GET | `/search?q=` | Full search (Meilisearch) |
| GET | `/suggestedsearch?q=` | Suggest (throttled) |

## Frontend ↔ API URLs

| Runtime | Env | Base URL |
|---------|-----|----------|
| Server (RSC, inside `frontend` container) | `API_URL` | `http://nginx/api` (set in compose) |
| Browser | `NEXT_PUBLIC_API_URL` | `http://localhost/api` |

See `frontend/services/api/client.ts` (`resolveApiBase()`). Do not use `http://nginx/...` in client-side `fetch`.

**Search UI:** overlay suggest is **client-only** (`HeaderSearchResult`); `/search` results use **server** `SearchPageResults` with `searchParams` + `<Suspense>` + `use()`.

## Tests

PHPUnit uses **`DB_DATABASE=appmarket_test`** (`backend/phpunit.xml`). Never run migrations/tests against dev `appmarket` without overrides.

From host (backend container must be up):

```bash
docker compose exec -T -e DB_DATABASE=appmarket_test -e DB_URL= backend \
  php artisan config:clear --ansi
docker compose exec -T -e DB_DATABASE=appmarket_test -e DB_URL= backend \
  php artisan test
```

From `backend/` on the host, `composer test` runs the same only if PHP/artisan execute **inside** the container workflow you use locally.

PhpStorm: PHPUnit config `backend/phpunit.xml`, PHP interpreter **Docker Compose → `backend`**, env `DB_DATABASE=appmarket_test`.

## Ops notes

- **nginx 502 on `/api`:** after `docker compose up` / rebuild **backend**, restart nginx (`docker compose restart nginx`) so FastCGI resolves the new container IP.
- **DB backup:** `php artisan db:backup` (needs `postgresql-client-18` in backend image). Scheduled in `routes/console.php`; files under `storage/app/backups/` (persisted in prod via Docker volume `laravel_storage` on `backend` / `worker` / `scheduler`). Restore via `psql` into `appmarket`, not R2. On first prod deploy with an empty volume, init dirs once: `docker compose exec backend php artisan storage:link` and ensure `storage/framework/{sessions,views,cache/data}`, `storage/logs`, `storage/app/backups` exist (`www-data` writable).
- **R2:** category images live in bucket; DB stores URLs. `FILESYSTEM_DISK=s3` in `backend/.env`.
- **Scout:** reindex after large catalog changes: `scout:import` / `scout:flush` on `Category`.

## Cursor + Laravel Boost

Open the **`AppMarket`** folder in Cursor. Enable **laravel-boost** in MCP (runs `php artisan boost:mcp` in `backend`). Keep `docker compose up -d`. Rules: `backend/AGENTS.md`. Refresh: `docker compose exec backend php artisan boost:update`.

## Environment files

| File | Purpose |
|------|---------|
| `.env` | Compose: Postgres, RabbitMQ, Meilisearch |
| `backend/.env` | Laravel app, DB hosts `postgres` / `redis` / `meilisearch`, R2 |
| `frontend/.env.local` | `NEXT_PUBLIC_*`, optional `API_URL` for SSR |
| `backend/.env.testing` | Reference for test drivers (PHPUnit forces DB in `phpunit.xml`) |

HTTPS: terminate TLS on nginx (`443`); internally keep `http://frontend:3000` and FastCGI to `backend:9000`.