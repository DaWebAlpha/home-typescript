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

## Milestone #2 — Fail-Fast Config & Typed Operational Error Hierarchy
**Date:** December 31, 2026

- **Fail-Fast Environment Validation:** Added case-insensitive `validator` utility (`server/src/utils/validator.ts`) and extended frozen `config` (`server/src/config/index.ts`) to enforce allowed `NODE_ENV` values (`development`, `test`, `production`) alongside `isDevelopment`, `isProduction`, and `isTest` runtime flags.
- **Base `AppError` Class:** Implemented typed `AppError` extending native `Error` (`server/src/errors/app.error.ts`) with `readonly` properties (`code`, `statusCode`, `details`, `isOperational`), `HttpStatusCode` enforcement, and clean `Error.captureStackTrace` handling.
- **Operational HTTP Error Subclasses:** Added 6 typed operational subclasses (`BadRequestError` `400`, `UnauthenticatedError` `401`, `ForbiddenError` `403`, `NotFoundError` `404`, `ConflictError` `409`, and `TooManyRequestsError` `429`) with dedicated option interfaces and barrel exports (`server/src/errors/index.ts`).
- **Global 404 & Error Middleware:** Built `notFoundMiddleware` and `handleErrorMiddleware` (`server/src/middlewares/`) using `unknown` error narrowing (`error instanceof AppError`) and `response.headersSent` guards, returning structured JSON errors while masking `500` details outside `development`.

## Milestone #3 — Structured Logging, MongoDB Connection & Graceful Shutdown
**Date:** January 1, 2027

- **Config Normalization & MongoDB Validation:** Added typed `stringNormalizer` (`server/src/utils/stringNormalizer.ts`) and extended frozen `config` (`server/src/config/index.ts`) with validated `mongoUri`, `logDirectory`, and `service` (`"hometeacher"`) settings.
- **Multi-Stream Rotating Loggers & Redaction:** Implemented typed `systemLogger`, `auditLogger`, and `accessLogger` (`server/src/logger/`) using `pino` + `pino-roll` daily rotating JSON files (`system/app-info`, `system/app-error`, `audit/app-audit`, `access/app-access`), `SENSITIVE_FIELDS` redaction (`remove: true`), `pino-pretty` terminal output in development, and silent mode in `test`.
- **Middleware Log Integration:** Replaced console logging in `notFoundMiddleware` and `handleErrorMiddleware` with structured `systemLogger.warn` and `systemLogger.error` (`{ err }` stack serialization).
- **MongoDB Lifecycle & Graceful Shutdown:** Added typed `mongooseOptions` (`Readonly<ConnectOptions>`), `connectDatabase` / `disconnectDatabase` helpers (`server/src/database/`), Mongoose connection event listeners, and `SIGINT` / `SIGTERM` graceful shutdown handling in `server/src/server.ts`.

## Milestone #4 — Security Hardening, Custom CORS & HTTP Access Logging
**Date:** January 1, 2027

- **Required Env Guard & Origin Allowlist:** Added startup validation for required environment variables (`MONGO_URI`) and parsed comma-separated `ALLOWED_ORIGINS` into a normalized `allowedOrigins` array in frozen `config` (`server/src/config/index.ts`).
- **Custom CORS & Security Headers:** Built typed `cors` middleware (`server/src/middlewares/cors.middleware.ts`) validating request `Origin` headers against `config.allowedOrigins` with `204` preflight handling, paired with `helmet` security headers and `10kb` JSON/URL-encoded body payload limits in `server/src/app.ts`.
- **HTTP Access Logging Middleware:** Implemented `accessLoggerMiddleware` (`server/src/middlewares/accessLogger.middleware.ts`) tracking request latency (`performance.now()`), HTTP status, method, path, IP, and User-Agent via `accessLogger` across `info`, `warn` (`4xx`), and `error` (`5xx`) levels.
