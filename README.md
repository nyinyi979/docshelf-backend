# DocShelf Admin

The DocShelf administration app uses React, Vite, TanStack Router, TanStack Query, and the DocShelf Fastify API.

## Architecture

The admin app follows TourFlow's feature-first structure:

```text
src/
├── app/                    # providers, query client, router
├── components/
│   ├── layout/             # shared application layout
│   └── ui/                 # lowercase shadcn primitives
├── features/
│   └── <feature>/
│       ├── components/     # route pages, forms, tables, dialogs
│       ├── api.ts          # request functions
│       ├── queries.ts      # TanStack keys and query options
│       └── types.ts        # feature contracts
└── lib/                    # API client, authentication, utilities
```

Routes lazy-load the page component owned by each feature. Query keys and
reusable options live beside their feature rather than inside route components.

## Setup

```bash
npm ci
cp .env.example .env
npm run dev
```

The first administrator is created by the API's `npm run db:seed` command. All protected requests use the stored JWT automatically; a 401 clears the local session.

The API client defaults to `http://127.0.0.1:7000` and automatically appends
`/api`. `VITE_FETCH_URL` can override the API origin when needed.

## Checks

```bash
npm run lint
npm run build
```
