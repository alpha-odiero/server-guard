# ServerGuard Web

Interactive Vue 3 dashboard and documentation platform for the **ServerGuard** Linux security auditing toolkit.

## What this is
- A **demo/educational** web app (sample data only).
- Shows dashboard metrics, scan simulation, security checks, reports, documentation, tutorials, and a learning lab.
- **Does not** run shell commands and **does not** connect to a real server.

## Tech
- Vue 3 + TypeScript + Vite
- Vue Router 4, Pinia
- Chart.js + vue-chartjs
- markdown-it + DOMPurify
- Vitest + Vue Test Utils

## Run
`ash
npm install
npm run dev
`

## Build / checks
`ash
npm run type-check
npm run test
npm run build
`

## Safety
- All displayed scan/report data is sample data.
- No real system is scanned from the browser.
- Do not store secrets in .env VITE_* variables or localStorage.
