# Production Learning Projects 16-20

This workspace contains five enterprise-style learning projects built with JavaScript, React, TypeScript, and Node patterns. They are intentionally designed as reference implementations: they include realistic folder structure, API contracts, database schemas, service-layer code, security boundaries, and implementation notes, but dependencies do not need to be installed for learning from the code.

## Projects

- `apps/16-blog-platform` - multi-user blog with RBAC, editorial workflow, comments moderation, and author pages.
- `apps/17-kanban-board` - Trello-lite board with nested state, fractional ordering, invitations, and activity logs.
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

## Shared Patterns

- Thin Express route handlers call service functions.
- Database writes that change money, inventory, capacity, or ordering are modeled as explicit transactions.
- Authorization is centralized through shared RBAC helpers.
- Prisma schemas document the persistence model for each project.
- Client apps demonstrate production state shape, optimistic updates, loading/error states, and typed API boundaries.
- Each app includes `docs/upskill.md`, a code-anchored learning and interview-prep guide for junior-to-mid-level growth.

These projects are deliberately compact, but the seams are realistic: each can be expanded into a runnable app by installing the listed dependencies, adding environment variables, running Prisma migrations, and wiring an auth provider or email/Stripe credentials.
