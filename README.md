# Advisor Availability

Frontend code challenge implementation: advisor listings with dynamic **Call** and **Chat** availability buttons.

Built as a standalone project (Next.js + MUI + TanStack Query), independent from Ascend/MFE tooling.

## Stack

- [Next.js](https://nextjs.org/) (App Router, TypeScript)
- [MUI](https://mui.com/)
- [TanStack Query](https://tanstack.com/query) for data fetching and 30s polling
- Built-in **Next.js API routes** as a lightweight backend with mock data

## Features

- Advisor listings page with profile info and pricing
- **CALL NOW** / **CALL LATER** button states
- **CHAT NOW** / **CHAT LATER** button states
- Disabled styling for unavailable actions
- Bonus: refreshes availability every **30 seconds** via a single batch request
- Real HTTP API calls to local backend routes (not in-memory client mocks)

## Backend note

The Beeceptor URLs from the challenge PDF were returning **404** at submission time. To keep the solution fully functional and demonstrate real API integration, this project includes a small backend implemented with **Next.js Route Handlers**:

- `GET /api/advisor-listings`
- `GET /api/advisor-availability?id={advisorId}`

Availability is computed server-side and rotates every **30 seconds**, so the polling bonus works against a real API.

## Getting started

### Prerequisites

- Node.js 20+
- npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Optional. The app works out of the box with the built-in `/api/*` routes.

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | Optional API base URL. Omit to use same-origin `/api/*` routes. |

### API contract

**Listings**

`GET /api/advisor-listings`

```json
[
  {
    "id": 1,
    "name": "Advisor Laura",
    "imageUrl": "https://...",
    "pricePerMinute": 4.99,
    "callAvailability": "now",
    "chatAvailability": "later"
  }
]
```

**Availability (single advisor)**

`GET /api/advisor-availability?id=1`

```json
{
  "id": 1,
  "callAvailability": "now",
  "chatAvailability": "later"
}
```

**Availability (batch — used by the frontend for polling)**

`GET /api/advisor-availability?ids=1,2,3`

Or omit query params to return all advisors:

`GET /api/advisor-availability`

The single-advisor endpoint (`?id=1`) remains available for API compatibility but is not used by the React client.

```json
[
  {
    "id": 1,
    "callAvailability": "now",
    "chatAvailability": "later"
  }
]
```

`callAvailability` and `chatAvailability` accept `"now"` or `"later"`.

## Scripts

```bash
npm run dev      # development server
npm run build    # production build
npm run start    # run production build
npm run lint     # eslint
npm run test     # unit tests (vitest)
```

## Project structure

```text
src/
├── app/
│   ├── api/             # Backend route handlers
│   └── page.tsx         # Listings page
├── components/
├── hooks/
├── server/
│   ├── data/            # Seed advisor data
│   └── advisorService.ts
├── services/            # Frontend API client
└── types/
```

## Tests

Unit tests cover:

- `advisorService` availability rotation and seed lookups
- `AvailabilityButton` now/later labels and disabled behavior
- `GET /api/advisor-availability` query validation and responses

```bash
npm test
```

## Implementation notes

- The frontend always calls the API over HTTP via `fetch`.
- Availability polling uses a **single batch request** every 30 seconds instead of one request per advisor.
- Availability changes are time-window based on the server, aligned with the 30s polling interval.
- The original challenge Beeceptor endpoints can still be supported by setting `NEXT_PUBLIC_API_BASE_URL` if they become available.

## Time to implement

_Approx. 4–5 hours_ (scaffold, UI, polling, backend API, README).

## Author

Kevin Batista
