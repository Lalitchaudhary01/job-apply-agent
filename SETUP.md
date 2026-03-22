# Setup Guide

## 1. Environment

Create `.env` from `.env.example` and fill:

- `MONGODB_URI`
- `OPENAI_API_KEY`
- `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` for alerts
- `JOB_AGENT_SECRET` if you later secure internal webhook routes

## 2. Services

Start Docker services:

```bash
docker compose up -d mongodb n8n
```

Open n8n at `http://localhost:5678`.

## 3. Install and Run

```bash
npm install
npm run dev --workspace @jobagent/api
npm run dev --workspace @jobagent/web
npx n8n start
```

Frontend runs on `http://localhost:5173` and API on `http://localhost:4000`.

## 4. Import n8n Workflows

Import these files into n8n:

- `workflows/job-fetch.workflow.json`
- `workflows/ai-filter.workflow.json`
- `workflows/apply.workflow.json`
- `workflows/notification.workflow.json`

Then update source-specific nodes:

- Replace demo payload generation in the fetch workflow with real API/RSS/Playwright extractors.
- Keep the backend ingest endpoint unchanged so scoring and storage remain centralized.
- Configure Telegram credentials if notifications are needed.

## 5. Recommended Execution Order

1. Run `Job Fetch Workflow` daily.
2. Optionally trigger `AI Filter Workflow` after fetch if you want a separate shortlist stage.
3. Use dashboard approval or an n8n webhook to queue applications.
4. Let `Apply Workflow` call the Playwright hook only for approved jobs.
5. Use `Notification Workflow` for a daily shortlist digest.

## 6. Source Integration Notes

- Wellfound: preferred via RSS/API when available for target query pages.
- Internshala: often needs lightweight scraping or manual import if no clean feed exists.
- Naukri: selectors and anti-bot defenses change often; prefer manual review plus targeted Playwright flows.
- LinkedIn: do not fully automate. Use notification plus manual apply.

## 7. Backend Endpoints

- `GET /jobs`
- `POST /jobs/ingest`
- `POST /applications`
- `POST /applications/result`
- `GET /applications`
- `GET /logs`

## 8. Data Model

- `jobs`: raw source info, AI score, recommendation, generated answers
- `applications`: approval state, apply mode, retries, applied time
- `logs`: workflow audit trail
