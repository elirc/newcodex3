# Architecture Map

## Workspace

- `packages/shared` (published to the workspace as `@learning/shared`) is imported by the servers of apps 16-30. It is Express-specific, not framework-agnostic:
  - `rbac.ts` - the shared `Role` union, `SessionUser`, `requireAuth` (401), `requireRoles` (403), `canManageResource`.
  - `errors.ts` - `AppError` plus `ConflictError` (409), `NotFoundError` (404), `ValidationError` (400).
  - `http.ts` - `asyncRoute` and `errorHandler`. The handler only recognises `AppError`; anything else, including a zod `ZodError` from `schema.parse`, becomes a 500.
  - `pagination.ts` - base64url JSON cursors and `takePlusOne` (clamps to 1-100, plus one).
- Every TypeScript app (16-40) has a `server` package, a `client` package, a Prisma schema, seed data, a README, and `docs/upskill.md`. Apps 31-40 keep their whole API in `server/src/index.ts` with in-memory arrays and do not use `packages/shared`.
- Every `-net` twin has a React `client` and an ASP.NET Core `net8.0` server, with no Prisma schema or seed script. `16-blog-platform-net` is split into `Domain/`, `Features/`, and `Infrastructure/` with EF Core InMemory; the other 24 twins are a single `server/Program.cs`.
- Clients are local-state mocks; none call their API.
- The code is written as learning-ready production scaffolding. It is intentionally not wired to installed dependencies, migrations, or real provider credentials.

## 16. Blog Platform

- `server/src/posts/workflow.ts` is the editorial state machine.
- `server/src/posts/service.ts` owns draft creation, transitions, public listing, author pages, and the editorial queue.
- `server/src/comments/service.ts` owns moderation queue behavior.

## 17. Kanban Board

- `server/src/boards/rank.ts` implements lexicographic ordering for drag-and-drop.
- `server/src/boards/service.ts` owns board membership checks, card movement, assignment, labels, due dates, and activity logs.
- `server/src/invitations/service.ts` owns token creation, hashing, expiration, and acceptance.

## 18. Team Chat

- `server/src/messages/service.ts` owns cursor pagination, unread counts, read cursors, and idempotent optimistic message reconciliation.
- `server/src/realtime/socket.ts` owns Socket.IO connection lifecycle and fanout.
- `server/src/realtime/presence.ts` keeps online and typing state in Redis with TTLs.

## 19. E-Commerce Storefront

- `server/src/cart/service.ts` owns guest carts, authenticated carts, and login merge.
- `server/src/checkout/service.ts` owns inventory decrement, order creation, Stripe Checkout, and webhook idempotency.
- `server/src/catalog/service.ts` owns product and variant administration.

## 20. Event Booking

- `server/src/bookings/service.ts` uses `SELECT ... FOR UPDATE` to safely allocate scarce ticket capacity.
- `server/src/tickets/qr.ts` creates QR ticket payloads.
- `server/src/jobs/email.ts` and `server/src/jobs/waitlist.ts` model deferred email and waitlist promotion work.

## 21. Invoicing App

- `server/src/invoices/money.ts` keeps money in integer cents and tax rates in basis points.
- `server/src/invoices/status.ts` is the invoice lifecycle state machine.
- `server/src/pdf/render.ts`, `server/src/email/service.ts`, and `server/src/jobs/recurring.ts` model PDF generation, invoice email delivery, and recurring BullMQ jobs.

## 22. Team Wiki

- `server/src/pages/service.ts` owns page creation, immutable revisions, diff, restore, and permission grants.
- `server/src/pages/tree.ts` uses a recursive CTE for nested page trees.
- `server/src/search/service.ts` uses Postgres full-text search with ranking and permission filtering.

## 23. Survey/Form Builder

- `server/src/forms/schema.ts` defines the dynamic form schema contract with discriminated question types.
- `server/src/forms/conditions.ts` and `server/src/responses/validate.ts` evaluate conditional logic and validate public responses.
- `server/src/responses/service.ts` and `server/src/exports/csv.ts` provide dashboard aggregation, JSONB answer filtering, and CSV export.

## 24. File Sharing App

- `server/src/files/service.ts` owns folder hierarchy, upload session creation, completion, and quota checks.
- `server/src/storage/s3.ts` owns presigned S3 upload/download URL creation.
- `server/src/shares/service.ts` owns hashed share tokens, optional password checks, expiry, and download link resolution.

## 25. Discussion Forum

- `server/src/comments/service.ts` uses materialized paths for nested comment ordering.
- `server/src/votes/service.ts` owns vote upserts, score deltas, and karma updates backed by unique vote constraints.
- `server/src/ranking/hot.ts` and `server/src/rate-limit/redis.ts` model ranking and Redis-backed post rate limiting.

## 26. Subscription Reminders

- `server/src/scheduling/timezone.ts` converts local renewal dates and IANA timezones into UTC reminder fire times.
- `server/src/subscriptions/service.ts` owns subscription creation, renewal advancement, and notification event scheduling.
- `server/src/scheduling/queue.ts`, `server/src/notifications/service.ts`, and `server/src/analytics/service.ts` model BullMQ jobs, provider delivery, and spending analytics.

## 27. ATS-lite

- `server/src/applications/service.ts` owns public application intake, resume scan hooks, and recruiter-only pipeline stage movement.
- `server/src/interviews/service.ts` owns interval-overlap conflict detection and structured feedback submission.
- `server/src/email/templates.ts` models templated candidate communication.

## 28. Restaurant Reservations

- `server/src/availability/engine.ts` owns interval overlap checks and table-combination search.
- `server/src/bookings/service.ts` rechecks availability, books table joins, builds floor-view state, and tracks no-shows.
- `server/src/sms/twilio.ts` isolates SMS provider behavior.

## 29. Personal Finance Dashboard

- `server/src/imports/normalizers.ts` parses messy bank CSV rows into canonical transactions and fingerprints.
- `server/src/imports/service.ts` owns idempotent ingestion, rule categorization, and optional server-side LLM categorization.
- `server/src/budgets/service.ts` and `server/src/reports/service.ts` model budget alerts and monthly report emails.

## 30. Headless CMS

- `server/src/content-types/schema.ts` is the meta-model layer: schemas that define entry schemas.
- `server/src/api-keys/service.ts` and `server/src/public-api/routes.ts` own hashed API-key authentication and versioned public API access.
- `server/src/webhooks/service.ts` owns signed outbound webhook delivery with retry/backoff metadata.

## 31-40. Single-File APIs

Each of these apps keeps routes, demo identity middleware, and in-memory data in `server/src/index.ts` (42-57 lines). The Prisma schema next to it describes the intended persistence model; the running code does not use it. Start from the app's `docs/upskill.md`.

## .NET Twins

- `16-blog-platform-net/server/BlogPlatform.Api/Program.cs` wires EF Core InMemory, scoped services, a header-based `CurrentUserMiddleware`, and one exception-to-status mapping (`UnauthorizedAccessException` 403, `KeyNotFoundException` 404, `ArgumentException`/`InvalidOperationException` 400).
- Every other twin's API is one `server/Program.cs` (49-146 lines) of minimal-API routes over in-memory collections. Read it next to the TypeScript twin's services to compare the same rules across stacks; the twin's `docs/upskill.md` lists what each one does and does not implement.
