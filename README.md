# JCCA Web

Web portal for JCCA incident management. Built with Angular 21, Tailwind CSS v4, and SSO authentication via Microsoft Entra ID (SAML).

## Prerequisites

- **Node.js** v20 or higher
- **npm** v10.9.4 or higher
- Access to the backend API running locally or at a configured URL

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and fill in the values:

```bash
cp .env.example .env
```

Edit `.env` with the appropriate values:

```env
API_URL=http://localhost:5000   # Backend base URL
SENTRY_DSN=                     # Sentry DSN (optional for local dev)
```

## Running locally

```bash
npm start
```

This runs `set-env` (generates `src/environments/environment.ts` from `.env`) and starts the dev server. Open [http://localhost:4200](http://localhost:4200) in your browser.

> The app redirects to `/login` automatically. To authenticate, the backend must be running with a SAML provider configured.

## Available scripts

| Command | Description |
|---|---|
| `npm start` | Dev server with hot reload |
| `npm run build` | Production build output to `dist/` |
| `npm test` | Run tests with Vitest |
| `npm run watch` | Build in watch mode |

## Tests

```bash
npm test
```

Uses **Vitest** as the test runner. Test files are `*.spec.ts` co-located with each component or service.

## Git hooks

The project uses **Husky** with the following hooks:
- `pre-commit`: formats code with Prettier via lint-staged
- `pre-push`: runs the full test suite before every push

Hooks are installed automatically on `npm install`.

## Tech stack

- **Angular** 21 (standalone components, signals)
- **Tailwind CSS** v4 with `@theme` in `styles.css`
- **Vitest** for unit testing
- **Husky** + **lint-staged** + **Prettier** for code quality
- **Sentry** for error monitoring
