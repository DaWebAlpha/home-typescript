# Development Log — home-js

## Milestone #1 — TypeScript Foundation & Immutable Config
**Date:** December 31, 2026

- **Project Initialization & Governance:** Configured private ES Module repository (`"type": "module"`, `"private": true`, `"license": "UNLICENSED"`) with `client/` and `server/` directory layout and Git ignore rules for `node_modules/`, `dist/`, and `.env`.
- **TypeScript 7 & Runtime Tooling:** Configured `tsconfig.json` (`target: "ES2022"`, `module: "NodeNext"`, `strict: true`) compiling `server/src/` to `server/dist/`, alongside `tsx` watch mode for development and Node.js production execution scripts.
- **Typed Utilities & Fail-Fast Config:** Added `toNumber` utility (`server/src/utils/toNumber.ts`) with barrel exports (`server/src/utils/index.ts`) to validate TCP port integers (`1`–`65535`) and fallback values, wired into an immutable `Object.freeze` `config` module loading `.env` via `dotenv` (defaulting to port `5400`).
- **Express 5 Server Bootstrap:** Initialized typed Express 5 application instance (`server/src/app.ts`) and server entry point (`server/src/server.ts`) listening on `config.port`.

## Milestone #1.1 — Typed Response Utilities & Health Endpoint
**Date:** December 31, 2026

- **HTTP Status Constants & Union Type:** Added frozen `HTTP_STATUS` constants (`server/src/constants/httpStatus.ts`) paired with a derived `HttpStatusCode` union type (`200 | 201 | 400 | 401 | 403 | 404 | 409 | 429 | 500`) and barrel export (`server/src/constants/index.ts`).
- **Typed Response Helper:** Built `sendResponse` (`server/src/utils/sendResponse.ts`) using Express `Request`/`Response` types and `HttpStatusCode` constraints to standardize JSON API payloads.
- **Modular Health Service & Routing:** Created `healthService` (`server/src/services/`) and mounted `healthRouter` (`GET /health`) through the central Express `router` in `server/src/app.ts`, verified live on port `5400` returning status, health message, and `process.uptime()`.

## Milestone #2 — Typed Operational Error Hierarchy
**Date:** December 31, 2026

- **Base `AppError` Class:** Implemented typed `AppError` extending native `Error` (`server/src/errors/app.error.ts`) with `readonly` properties (`code`, `statusCode`, `details`, `isOperational`), `HttpStatusCode` enforcement, and clean `Error.captureStackTrace` handling.
- **Operational HTTP Error Subclasses:** Added 6 typed operational subclasses (`BadRequestError` `400`, `UnauthenticatedError` `401`, `ForbiddenError` `403`, `NotFoundError` `404`, `ConflictError` `409`, and `TooManyRequestsError` `429`) with dedicated option interfaces and barrel exports (`server/src/errors/index.ts`).
