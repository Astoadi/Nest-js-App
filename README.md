# TeamFlow Backend

Backend API for TeamFlow built with [NestJS](https://nestjs.com/) (v12), TypeScript (ESM), and [Vitest](https://vitest.dev/).

## Tech Stack

- **Framework:** NestJS 12 (`@nestjs/platform-express`)
- **Language:** TypeScript 6 (ES Modules)
- **Testing:** Vitest & Supertest
- **Linting & Formatting:** Oxlint (`oxlint --type-aware`) & Prettier

## Prerequisites

- Node.js (v20+ recommended; `@types/node` v24 configured)
- npm

## Project Setup

```bash
npm install
```

## Running the Application

The server listens on `process.env.PORT` or `3000` by default, with a global route prefix of `/api/v1`.

```bash
# Development
npm run start

# Watch mode
npm run start:dev

# Debug mode (with watch)
npm run start:debug

# Build and run production
npm run build
npm run start:prod
```

## API Endpoints

All routes are prefixed with `/api/v1`.

| Method | Path | Description | Example Response |
| --- | --- | --- | --- |
| `GET` | `/api/v1` | Root greeting | `"Hello World!"` |
| `GET` | `/api/v1/health` | Service health check | `{"status":"OK","message":"Nest js api is running","now":"..."}` |

## Testing

```bash
# Unit tests
npm test

# Watch mode
npm run test:watch

# Test coverage
npm run test:cov

# End-to-end tests
npm run test:e2e
```

## Linting & Formatting

```bash
# Run type-aware linter
npm run lint

# Format source and test files
npm run format
```

## Project Structure

```text
src/
├── health/
│   ├── health.controller.ts
│   ├── health.controller.spec.ts
│   ├── health.module.ts
│   ├── health.service.ts
│   └── health.service.spec.ts
├── app.controller.ts
├── app.controller.spec.ts
├── app.module.ts
├── app.service.ts
└── main.ts
test/
└── app.e2e-spec.ts
```
