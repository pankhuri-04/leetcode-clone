# CodeChallenge Hub - Fullstack (Frontend + Mock Backend)

This repo contains a React frontend and a Node/Express mock backend that simulates running solutions.

## How to run locally

1. Start backend

```bash
cd backend
npm install
npm start
```

2. Start frontend (in a separate terminal)

```bash
cd frontend
npm install
npm start
```

Frontend is a Vite dev server. The frontend calls backend under /api. When running locally, you can start backend on port 4000 and the frontend will proxy or call the correct endpoint.

## Notes

The backend /api/run endpoint is a mock runner for demo purposes only.
