# Project System Rules

These rules are mandatory for all future work in this project.

## Architecture

- Always use a `src`-based structure for application code.
- Always place routes, layouts, pages, and route handlers under `src/app`.
- Always place reusable UI components under `src/components`.
- Always place backend code under `src/server`.
- Never introduce or reintroduce root-level `app/` or `components/` architecture for production code.

## Backend Patterns

- Always use the service layer pattern for business logic.
- Always use the repository pattern for database access.
- Never call Prisma or database clients directly from route handlers or page components.
- Always keep route handlers thin and delegate work to services.

## Validation

- Always validate input through DTO schemas before invoking service logic.
- Always keep DTO schemas in a dedicated DTO layer such as `src/server/dto`.
- Never trust request payloads, query params, or mutable client state without DTO validation.

## Errors

- Always use central error handling for API routes.
- Always convert thrown errors into consistent application error types.
- Always return structured error responses from route handlers.
- Never scatter ad hoc `try/catch` response formatting across handlers when the central handler can own it.

## Observability And Protection

- Always include logging for important backend flows, especially API request success/failure paths.
- Always apply rate limiting to externally reachable API routes.
- Always keep configuration environment-based and centralized.
- Never hardcode environment-specific secrets, URLs, limits, or behavior directly in feature code.

## Quality Bar

- Never build demo architecture, mock-only production paths, or placeholder backend structure presented as real architecture.
- Always implement production-oriented structure when adding auth, APIs, persistence, background workflows, or server-side logic.
- Always prefer extensible, maintainable modules over one-off shortcuts.
