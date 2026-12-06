# API Integration (Future)

The app is demo-only by default (src/services/api.service.ts has enabled: false).

To integrate a real backend later:
1. Add a backend endpoint that serves ServerGuard JSON reports.
2. Set VITE_API_BASE_URL in .env (no secrets).
3. Implement typed fetches in src/services/api.service.ts.
4. Replace demo loaders in stores/services with API calls.
5. Keep explicit UI labels when data is live vs sample.

Never execute shell commands from the browser. Real scans must run on a controlled backend/agent.
