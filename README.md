# Vastra — E-commerce Analytics Dashboard

A responsive React analytics dashboard for a direct-to-consumer ethnic-wear brand. Built for the MaMo TechnoLabs Stage 2 frontend assignment.

## Included requirements

- React frontend with reusable components and responsive layout.
- Express REST API (`/api/analytics`, `/api/orders`, `/api/meta`, `/api/health`). The included API is a runnable demo API with seeded sample order data; it can be replaced with the company's API.
- KPI cards, revenue/order trend chart, category revenue chart, product performance and city summaries.
- Date range filtering, category/status filtering and order search.
- Click chart categories/products/cities to open related order records.
- CSV and PDF exports.
- Loading, error and empty states.
- Playwright end-to-end tests for dashboard loading, search/export visibility and navigation.

## Requirements

Node.js 18+ and npm.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173. The frontend runs on port 5173 and the demo API runs on port 4000.

## Run tests

```bash
npx playwright install
npm run test:e2e
```

## Production build

```bash
npm run build
```

The generated frontend is in `dist/`.

## Connect a real company API

The assignment screenshot does not provide a company API URL, endpoint names, authentication method or response schema. Therefore this project includes a working Express demo API so all dashboard workflows can be demonstrated immediately. To connect the actual company API:

1. Copy `.env.example` to `.env`.
2. Set `VITE_API_BASE_URL` to the API base URL.
3. Update `src/lib/api.js` to match the company's endpoint paths and response schema.
4. If authentication is required, add the approved token/header handling there. Never commit secrets to GitHub.

## Deploy

Deploy the frontend (Vite) to Vercel or Netlify and deploy the Express API to Render or another Node.js host. Set `VITE_API_BASE_URL` in the frontend hosting environment to the deployed API URL, then redeploy. Configure CORS on the API for the deployed frontend origin.

## Before submission

- Replace demo data with the company's API if credentials/specification are provided.
- Run `npm run build` and `npm run test:e2e`.
- Push the repository to GitHub.
- Deploy and add the live URL to your submission.
- Record a short walkthrough showing filters, chart drill-down and CSV/PDF downloads.

## Important note on sample data

The included API generates sample orders for demonstration. KPI comparison percentages are illustrative UI labels, not calculated historical comparisons. Connect verified historical API data before presenting those percentages as business metrics.
