# Production Learning Projects 16-40

This workspace contains 25 enterprise-style learning projects (numbered 16-40) built with TypeScript, React, Express, and Prisma, plus a C#/ASP.NET Core + React twin of each one (`apps/NN-name-net`), for 50 apps in total. They are reference implementations to read: they include realistic folder structure, API contracts, database schemas, service-layer code, and security boundaries, but dependencies do not need to be installed for learning from the code. Nothing in the repo has tests or migrations.

## Projects

Full service-layer builds (16-30):

- `apps/16-blog-platform` - multi-user blog with RBAC, editorial workflow, comments moderation, and author pages.
- `apps/17-kanban-board` - Trello-lite board with nested state, lexicographic rank ordering, invitations, and activity logs.
- `apps/18-team-chat` - real-time chat with Socket.IO, cursor pagination, unread counts, optimistic message reconciliation, and Redis presence.
- `apps/19-ecommerce-storefront` - storefront with variant catalog, guest carts, login merge, Stripe Checkout, webhooks, inventory transactions, and admin management.
- `apps/20-event-booking` - event booking with capacity locks, QR tickets, email confirmations, waitlist promotion jobs, and booking limits.
- `apps/21-invoicing-app` - invoicing with clients, line items, integer money, tax rules, PDFs, payment links, status transitions, and recurring jobs.
- `apps/22-team-wiki` - nested wiki pages with immutable version history, diffs, restore, permissions, recursive CTEs, and full-text search.
- `apps/23-survey-form-builder` - Typeform-lite builder with JSONB schemas, conditional logic, response validation, dashboards, JSONB queries, and CSV export.
- `apps/24-file-sharing-app` - Dropbox-lite folders, presigned S3 upload/download flows, resumable upload metadata, quotas, and secure share links.
- `apps/25-discussion-forum` - Reddit-lite communities, nested comments, votes, karma, hot/top/new ranking, and Redis rate limiting.
- `apps/26-subscription-reminders` - recurring subscription tracking, timezone-correct reminders, BullMQ scheduling, notification preferences, digests, and spending analytics.
- `apps/27-ats-lite` - applicant tracking with public job applications, resume scanning hooks, pipeline stages, interview conflict detection, feedback forms, and email templates.
- `apps/28-restaurant-reservations` - restaurant reservations with table combinations, interval availability, public booking widget, floor view, no-shows, and SMS confirmations.
- `apps/29-personal-finance-dashboard` - finance dashboard with messy CSV imports, idempotent ingestion, rules and AI-assisted categorization, budgets, net worth, and reports.
- `apps/30-headless-cms` - capstone headless CMS with dynamic content schemas, entries, publish lifecycle, hashed API keys, versioned public API, rate limits, and webhooks.

Single-file API builds (31-40), where the whole server is `server/src/index.ts` with in-memory arrays, next to a Prisma schema and seed:

- `apps/31-multi-tenant-crm` - tenant-scoped deals, contacts, soft deletes, and audit events.
- `apps/32-helpdesk-ticketing` - tickets with assignment, priorities, internal notes, canned replies, SLA timers, and reopen/close flows.
- `apps/33-inventory-warehouse-manager` - products, locations, purchase orders, transfers, adjustments, low-stock alerts, and ledger-style accounting.
- `apps/34-oauth-saas-identity-portal` - sessions, refresh tokens, password reset, MFA-ready design, organization memberships, and security events.
- `apps/35-analytics-reporting-dashboard` - saved reports, filters, date ranges, charts, exports, scheduled emails, and report permissions.
- `apps/36-feature-flag-management` - flags, environments, rollout percentages, targeting rules, audit history, and public evaluation endpoints.
- `apps/37-bulk-import-review-tool` - CSV uploads, column mapping, row validation, error review, approval, batch import, and rollback.
- `apps/38-admin-settings-permissions-console` - teams, roles, custom permissions, settings, billing settings, audit logs, and admin-only views.
- `apps/39-third-party-integration-sync-hub` - provider connections, OAuth tokens, sync runs, webhooks, retries, logs, and conflict resolution.
- `apps/40-observability-incident-dashboard` - services, incidents, alert rules, metrics snapshots, status updates, deduplication, and postmortems.

.NET twins: every project above has an `apps/NN-name-net` folder with a React client and an ASP.NET Core (`net8.0`) API. `16-blog-platform-net` is a layered project (`Domain/`, `Features/`, `Infrastructure/`) using EF Core InMemory; every other twin is a single `server/Program.cs` minimal API over in-memory collections.

## Shared Patterns

- `packages/shared` provides RBAC middleware, error classes, the async route wrapper and error handler, and cursor helpers to the TypeScript servers. See [ARCHITECTURE.md](ARCHITECTURE.md).
- Thin Express route handlers call service functions (projects 16-30).
- Database writes that change money, inventory, capacity, or ordering are modeled as explicit transactions.
- Prisma schemas document the persistence model for each TypeScript project.
- Identity is a demo boundary: 15 of the 25 TypeScript servers read the caller from an `x-user-id` header, and 16 verifies a JWT. Only 16, 19, and 20 use the shared `requireRoles` middleware.
- Client apps are local-state React mocks that show the intended UI state shape (optimistic rows, queues, role switches). None of them call their API.
- Each app includes `docs/upskill.md`, a code-anchored learning and interview-prep guide for junior-to-mid-level growth.

## Running Anything

The root [package.json](package.json) declares npm workspaces (`apps/*/client`, `apps/*/server`, `packages/*`) with `typecheck`, `lint`, and `test` scripts that fan out to every workspace. These were not run as part of this documentation pass. Each TypeScript server also needs its own environment (Postgres `DATABASE_URL`, and for some apps Redis, Stripe, S3, or email credentials) plus Prisma migrations, which are not included.
