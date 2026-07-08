# Portfolio

A full-stack portfolio starter. This repository contains two apps that run
independently:

| App        | Stack                                                            | Dev URL                 |
| ---------- | ---------------------------------------------------------------- | ----------------------- |
| `frontend` | React 19 · Vite · TypeScript · Tailwind CSS v4 · shadcn/ui       | http://localhost:5173   |
| `backend`  | Spring Boot 3 · Java 21 · Maven · Spring Web / Security / MongoDB | http://localhost:8080   |

> **Status:** scaffolding only. No features are built yet — both apps just
> start cleanly and the frontend can reach the backend health endpoint.

---

## Prerequisites

- **Node.js** 20+ and npm
- **Java** 21 (Temurin or similar)
- **Maven** 3.9+
- **MongoDB** (optional) — the backend boots without it; you only need Mongo
  once real data features are added. Default URI is
  `mongodb://localhost:27017/portfolio`.

---

## Backend (Spring Boot)

```bash
cd backend

# Run the app (downloads dependencies on first run)
mvn spring-boot:run
```

The API starts on **http://localhost:8080**.

**Health check:**

```bash
curl http://localhost:8080/api/health
# {"status":"UP"}
```

### Configuration

`backend/src/main/resources/application.yml` reads the following from the
environment, with sane local defaults:

| Env var       | Default                                   | Purpose                        |
| ------------- | ----------------------------------------- | ------------------------------ |
| `MONGODB_URI` | `mongodb://localhost:27017/portfolio`     | MongoDB connection string      |
| `JWT_SECRET`  | a 64-char dev secret (override in prod!)  | Signing key for JWTs (jjwt)    |

Example with overrides:

```bash
MONGODB_URI="mongodb://user:pass@host:27017/portfolio" \
JWT_SECRET="your-strong-secret" \
mvn spring-boot:run
```

CORS is enabled for the frontend origin `http://localhost:5173`.

---

## Frontend (React + Vite)

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app starts on **http://localhost:5173** and shows a placeholder homepage
that pings the backend health endpoint.

### Configuration

`frontend/.env` (copy from `.env.example`):

```bash
VITE_API_BASE_URL=http://localhost:8080
```

### Useful scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start Vite dev server (port 5173)    |
| `npm run build` | Type-check and build for production  |
| `npm run preview` | Preview the production build       |
| `npm run lint`  | Run oxlint                           |

### Project layout

```
frontend/src/
├── components/      # Shared UI (components/ui = shadcn/ui primitives)
├── features/        # Feature modules (auth, projects, …) — added later
├── hooks/           # Reusable React hooks (e.g. useHealth)
├── lib/             # Shared utilities (api axios client, cn helper)
├── pages/           # Route-level components
├── App.tsx          # Route table
└── main.tsx         # App entry + BrowserRouter
```

Fonts: **Inter** (sans) and **JetBrains Mono** (mono), loaded via Google Fonts
and wired into the Tailwind theme (`font-sans`, `font-mono`).

Add shadcn/ui components with:

```bash
cd frontend
npx shadcn@latest add <component>
```

---

## Running both together

Open two terminals:

```bash
# Terminal 1 — backend
cd backend && mvn spring-boot:run

# Terminal 2 — frontend
cd frontend && npm run dev
```

Then visit **http://localhost:5173**. The status pill on the homepage should
read “API is up” once the backend is running.
