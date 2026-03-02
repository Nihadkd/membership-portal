# production-saas-template

Reusable production-ready Next.js SaaS starter with:

- `src/app` architecture
- service layer pattern
- repository pattern
- DTO validation
- centralized error handling
- structured logging
- API rate limiting
- Prisma + SQLite starter database
- cookie-based authentication
- role-based authorization

## Quick start

1. Copy or clone this folder into a new project directory.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Run `npx prisma generate`.
5. Run `npx prisma db push`.
6. Run `npm run db:seed`.
7. Run `npm run dev`.

## Default seeded user

- Email: `admin@example.com`
- Password: `ChangeMe123!`

Change these immediately in any real environment.

## Project structure

- `src/app`: routes, layouts, pages, route handlers
- `src/components`: reusable UI components
- `src/server/services`: business logic
- `src/server/repositories`: database access
- `src/server/dto`: request DTO schemas
- `src/server/http`: centralized route handling
- `src/server/lib`: errors, logging, rate limiting, DTO parsing
- `src/server/config`: environment configuration
- `prisma`: schema and seed logic

## Non-negotiable rules

See `AGENTS.md`. This template is intended to enforce production architecture, not demo structure.
