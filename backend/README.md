# Backend - Mock Runner
Run:
npm install
npm start
The backend exposes:
GET /api/problems
GET /api/problems/:id
POST /api/run  { problemId, code }
The runner is a mock that returns a plausible pass/fail response.
