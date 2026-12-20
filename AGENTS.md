# AGENTS.md

Home-services marketplace: Laravel 11 + Inertia 1 + React 18/TypeScript + Ziggy + shadcn/ui + PostgreSQL 16. Roles: `customer`, `service_provider`, `admin`.

## Environment

- Runtime is Docker Compose (`docker compose up`): app on `http://localhost:8000`, plus Vite, queue worker, and Postgres. There is no local `vendor/` or `node_modules/` by default.
- Package manager is Bun (`bun.lockb`), though npm scripts also work. PHP formatting is Pint (`./vendor/bin/pint`).
- Tests are Pest (`./vendor/bin/pest`, feature directory uses `RefreshDatabase`). They run against the Postgres connection from `.env`; the SQLite override in `phpunit.xml` is commented out.

## Read before UI work

- [`.commandcode/design/design-system.md`](.commandcode/design/design-system.md) holds the authoritative tokens (teal/warm-paper palette, Figtree type, radius, button variants, status colors, anti-references).
- [`.commandcode/taste/taste.md`](.commandcode/taste/taste.md) holds layout/width preferences (wide modals, card grids over tables).

## Domain vocabulary

- **Review** in routes, controllers, and pages means the `ServiceRating` model (`service_ratings` table). Routes are `reviews.*`; the model and its relation are `ServiceRating` / `rating`.
- **Booking status machine**: statuses are `pending`, `active`, `rejected`, `completed`, `canceled`, `rescheduled`. Explicit route actions move them: provider `approve` → `active`, `reject` → `rejected`, `complete` → `completed`, customer/provider `cancel` → `canceled`, `reschedule` sets a new datetime (`rescheduled` for provider, `pending` for customer). Controller actions are bare status updates; which buttons appear per status/viewer lives in `resources/js/components/booking-actions.tsx`.
- **Fare quote**: `initial_fare + fare_per_km * distance`. The booking modal computes it from OSRM driving distance (`book-modal.tsx`); `bookings.store` validates and stores the submitted `distance` and `fare` as-is and adds a day to the parsed datetime.
- **Setup gate**: users with `completed = false` are redirected to `complete-setup` by `CheckUserCompleted`. Users with `status = banned` cannot log in (`LoginRequest::authenticate`).
- **Role gate**: authorization is inline, with no Policies — `if (Auth::user()->role !== ...) abort(403, 'Unauthorized action.');`, plus `user_id` ownership checks for provider-owned services.

## Conventions

- **Backend**: business logic and validation live inline in controllers and some route closures (`$request->validate(...)`); no Actions/Services/Repositories layer. Pages render with `inertia('Page/Name', [...])` or `Inertia::render`; page names map 1:1 to `resources/js/Pages/<Name>.tsx`. Image uploads use the `public` disk and are stored with a manual `/storage/` prefix.
- **Frontend**: call Ziggy's global `route('name', params)` without importing (typed in `resources/js/types/global.d.ts`). Shared props come only from `HandleInertiaRequests` (`auth.user`), read via `usePage()`. Each page wraps itself in `<Layout>` or `<AuthLayout>`. Forms use Inertia `useForm`; uploads send `FormData` with `forceFormData: true`. Lists use `components/card-grid.tsx` card grids. Style with shadcn/ui primitives from `components/ui/*` and `cn()` from `@/lib/utils`; status colors come from `booking-status-badge.tsx` and `user-status-badge.tsx`.
- **Database**: Postgres enum columns for `role`, `status`, and booking status; seeders use idempotent `firstOrCreate`/`updateOrCreate`. Only `UserFactory` exists and it is stale against the `users` schema (emits `name`, omits `first_name`/`last_name`/`role`) — fix it before relying on it.
- **Route quirks**: service update is `POST /services/{service}`; profile edit lives at `/profile/edit`; `services.index` returns raw JSON rather than Inertia.

## Gotchas

- `routes/web.php` imports `GuzzleHttp\Psr7\Request` by mistake — keep the correct `Illuminate\Http\Request`.
- `@/` imports are declared in `tsconfig.json` only; `vite.config.js` has no matching `resolve.alias`.
- Breeze-scaffolded `tests/Feature/ProfileTest.php` targets `/profile` and `name`, which no longer match the routes and schema.
- `BookingSeeder` is standalone and not called from `DatabaseSeeder`.
