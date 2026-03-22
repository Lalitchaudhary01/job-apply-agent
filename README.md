# JobAgent

AI-powered job application agent for fresher and entry-level Full Stack, MERN, Frontend, and Backend roles. The stack is split into:

- `apps/web`: React + TypeScript dashboard
- `apps/api`: Node.js + Express + MongoDB API
- `workflows`: n8n JSON exports
- `scripts`: Playwright-based hybrid apply hook

## Features

- Daily job fetch workflow for Wellfound, Internshala, and Naukri-compatible inputs
- AI scoring based on role, skills, location, and experience fit
- Cover letter and application answer generation
- Manual approval gate before automatic apply
- Dashboard for jobs, applications, filters, and logs
- Retry-safe application pipeline with audit logging

## Quick Start

1. Copy `.env.example` to `.env`.
2. Start MongoDB and n8n with Docker:

```bash
docker compose up -d mongodb n8n
```

3. Install dependencies:

```bash
npm install
```

4. Start backend and frontend in separate terminals:

```bash
npm run dev --workspace @jobagent/api
npm run dev --workspace @jobagent/web
npx n8n start
```

5. Import workflows from `workflows/*.json` into n8n.

## Environment

See `.env.example` for all required values.

## Folder Structure

```text
jobagent/
├── apps/
│   ├── api/
│   └── web/
├── scripts/
├── workflows/
├── docker-compose.yml
└── .env.example
```

## Notes

- LinkedIn full auto-apply is intentionally excluded.
- Source-specific scraping selectors change frequently. The workflows are structured so you can plug in API, RSS, or Playwright extraction per source without changing the core backend.
