# CareerPilot 🚀

**Your personal job-search command center.** A responsive MERN app for tracking applications, progress, and follow-ups without losing opportunities across email threads or spreadsheets.

> Built as a full-stack practical assessment for the **Frigga Cloud Software Developer Intern** role. This is a *job application tracker*, not an external AI-powered recommendation engine. The app works without third-party AI APIs.

## What problem does it solve?

Candidates often lose track of where they applied, whether an interview is pending, and which opportunity needs a follow-up. CareerPilot centralizes the pipeline in a private dashboard.

## Features

- Sign up, sign in, sign out; salted bcrypt password hashes and HTTP-only session cookies.
- Create, view, edit, and delete job applications.
- Track **Wishlist → Applied → Interview → Offer / Rejected** stages.
- Dashboard cards with pipeline metrics and a donut chart.
- Track next actions and follow-up dates; view upcoming tasks.
- Filter by application status; search by company, job title, or location.
- Record job links, applied dates, salary/stipend, and notes.
- Responsive interface, form validation, helpful loading and error states, and a delete confirmation.
- Strict backend validation, isolated per-user records, authorization, rate-limited auth, and integration tests.

## Technology

| Layer | Technology |
| --- | --- |
| Frontend | React 18, Vite 6, React Router 7, Recharts, Lucide icons, Axios, plain CSS |
| Backend | Node.js 20+, Express 4 |
| Database | MongoDB, Mongoose |
| Authentication & security | bcryptjs, JWT in HTTP-only cookie, Helmet, CORS, Zod, express-rate-limit |
| Testing & CI | Node test runner, Supertest, mongodb-memory-server, ESLint, GitHub Actions |

## Architecture

```text
client/src/
  App.jsx           React routes, auth, dashboard, CRUD forms, components
  api.js            Axios client + error messages
  styles.css        Responsive design system
server/src/
  index.js          Environment validation, Mongo connection, server startup
  app.js            Express config, security and route mounting
  models/           User and Application Mongoose models
  routes/           Auth and application REST endpoints
  middleware.js     JWT authentication and centralized errors
  validation.js     Zod request schemas
server/test/        API integration tests
.github/workflows/  CI: lint, test, build
```

**Data flow:** React → Axios (`/api`) → Express routes → Zod validation → auth middleware → Mongoose models → MongoDB. Each application stores an `ObjectId` reference to its owner, and all list/update/delete queries are scoped by the authenticated user's ID.

## Setup / installation

**Prerequisites:** Node.js **20+**, npm, and MongoDB running locally or an Atlas MongoDB cluster.

```bash
git clone https://github.com/ruchikummari/CareerPilot.git
cd CareerPilot
npm install
cp server/.env.example server/.env
```

Update `server/.env` with your `MONGODB_URI` and a strong random `JWT_SECRET` (at least 32 characters). For a local MongoDB instance, the sample URI is `mongodb://127.0.0.1:27017/careerpilot`. **Never commit your `.env` file or MongoDB credentials.**

To generate a random JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## Run locally

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend health endpoint: http://localhost:5001/api/health
- Vite proxies `/api` to the local backend, so frontend requests require no custom URL.
- If you use a separately hosted API, configure `VITE_API_URL` at frontend build time, and `CLIENT_ORIGIN` on the backend. For cross-site deployment, cookie `SameSite` and CSRF protections will need additional setup before use.

**To verify:** register → create an application → update it to Interview → search/filter → delete → sign out/in. Use `docs/TESTING.md` to review the full manual checklist.

## API reference

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | API health |
| POST | `/api/auth/register` | Register + set cookie |
| POST | `/api/auth/login` | Login + set cookie |
| GET | `/api/auth/me` | Current authenticated user |
| POST | `/api/auth/logout` | Clear cookie |
| GET | `/api/applications` | List this user's applications |
| POST | `/api/applications` | Create application |
| PATCH | `/api/applications/:id` | Update owned application |
| DELETE | `/api/applications/:id` | Delete owned application |

**Response conventions:** validation errors use `400`; authentication failures use `401`; duplicates use `409`; another user's record is indistinguishable from a missing record (`404`); successful delete returns `204`.

## Testing and code quality

```bash
npm run lint
npm test
npm run build
```

API tests verify health, registration, password hashing, duplicate emails, login/logout sessions, authentication, CRUD, cross-account isolation, malformed IDs/statuses and unsafe job URLs. In-memory MongoDB tests may download an ephemeral MongoDB binary during the first test run. GitHub Actions runs lint, tests, and build on push/PR.

See `docs/TESTING.md` for manual checks and known limitations.

## Screenshots

### Login Page
![Login](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/home.png)

### Applications
![Applications](screenshots/applications.png)

### Application View
![Application View](screenshots/application-view.png)

### New Application
![New Application](screenshots/newApplication.png)

## AI development experience — Code0

The assignment specifically requires the **[Frigga Code0 extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0)** and 3–5 documented uses. See [`docs/CODE0-LOG.md`](docs/CODE0-LOG.md) for the structured log and suggestions for hands-on reviews, refactoring, debugging and test generation. **The log must be completed from actual Code0 interactions**; assistance from other tools must not be attributed to Code0.

## Future improvements

- Reminder notifications and calendar integration.
- Import applications from CSV.
- More targeted insight metrics and interview prep workflows.
- Password recovery and production-grade deployment hardening.

## Submission checklist

- [x] MERN architecture, application routes, persistent MongoDB models, validation/error handling.
- [x] Account separation and owner-restricted CRUD endpoints.
- [x] Frontend dashboard, forms, search, filter, responsive layout.
- [x] Automated API tests and CI workflow (execution status must be verified).
- [x] Setup, architecture, testing and limitation documentation.
- [ ] Run full local/manual QA and record evidence.
- [ ] Complete 3–5 genuine Code0 interactions with independent verification.
- [ ] Add screenshots or a short screen recording.
- [ ] Verify CI is green on `main`, then submit the public repository URL.
