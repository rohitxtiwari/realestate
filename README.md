# Bhoomi — Real Estate Property Portal

A property discovery and listing platform for the Indian market: search, list,
and inquire about properties, with an admin dashboard for tracking activity.

## Stack

- **Frontend:** React + Vite + Tailwind CSS, React Router, Recharts (admin charts)
- **Backend:** Plain Node.js (`http` module only — no Express, per the project brief).
  Data is stored in JSON files under `backend/data/`, which is enough to run and
  demo the whole flow without setting up a database.
- **Currency:** INR (₹), formatted via `Intl.NumberFormat`
- **Locations:** a curated set of major Indian cities for instant browsing, plus a
  live lookup against the free [India Post Pincode API](https://api.postalpincode.in)
  when a user enters a 6-digit PIN code. See `frontend/src/services/locations.js`
  for notes on swapping this for a global geocoding API (e.g. Nominatim/OSM or
  GeoDB Cities) if you want worldwide coverage later — the rest of the app only
  consumes `{ city, state }`, so that's the only file that would need to change.

## Running it locally

You'll need Node.js 18+ installed.

**1. Backend (port 4000)**
```bash
cd backend
npm start
```

**2. Frontend (port 5173)**
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The Vite dev server proxies `/api/*` requests to
the backend automatically (see `frontend/vite.config.js`), so no CORS config
is needed in development.

For a production build: `npm run build` inside `frontend/`, then serve the
`dist/` folder with any static host, pointing `/api` at wherever you deploy
`backend/server.js`.

## API reference (backend/server.js)

| Method | Route                  | Purpose                                  |
|--------|-------------------------|-------------------------------------------|
| GET    | `/api/properties`       | List/search properties (query filters: `location`, `type`, `listingType`, `minPrice`, `maxPrice`, `bedrooms`, `amenities`) |
| GET    | `/api/properties/:id`   | Single property detail                    |
| POST   | `/api/properties`       | Create a listing                          |
| POST   | `/api/inquiries`        | Submit a buyer/seller inquiry             |
| GET    | `/api/inquiries`        | List inquiries (used by the admin panel)  |
| POST   | `/api/users/register`   | Create an account (password hashed with PBKDF2) |
| POST   | `/api/users/login`      | Authenticate                              |
| GET    | `/api/analytics`        | Counts + breakdowns for the admin dashboard |

## Design notes

The palette and type system are pulled from materials you'd actually find in
an Indian home rather than a generic tech-startup look:

- **Moss green** (`#5B6E52`) — primary buttons/links, like a courtyard plant
- **Clay/terracotta** (`#A56B4B`) — accents, like a brick or wood stain
- **Warm plaster** (`#F5F1E8`) — page background
- **Sand** (`#ECE5D5`) — card/section backgrounds
- Display type: **Fraunces** (warm serif) · Body: **Inter** · Data/specs: **IBM Plex Mono**

The "browse by city" section uses material swatches (sandstone, teakwood,
granite, basalt, terracotta) tied to each city's traditional building
material, instead of generic filter pills — a small nod to the brief's
request for a palette inspired by real house materials.

## Modules covered

- User registration & login
- Property listing management (create + search/filter)
- Advanced search filters (location, price range, bedrooms, type, amenities)
- Contact/inquiry system (per-property and general)
- Inquiry management (admin table)
- Analytics dashboard (totals + listings-by-city chart)
- Admin panel (`/admin` route)

## What's intentionally left as a next step

- Real authentication sessions (JWT/cookies) — currently the logged-in user is
  just stored in `localStorage` after register/login, fine for a coursework
  demo but not production-secure.
- Image upload — property photos currently reference external URLs (Unsplash)
  as placeholders per the brief; swap in a real upload flow (e.g. S3 or local
  disk storage) when ready.
- A real database (Postgres/MongoDB) in place of the JSON files, if the
  dataset needs to grow past a few hundred listings or handle concurrent writes.
