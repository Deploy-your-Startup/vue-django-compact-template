# Serve a Vue entry point from Django

**Status**: Accepted

## Context

A small application needs Vue interactivity and Django sessions with a single
deployment. The backend build context and its workflow already travel together.

## Decision

Keep Vue in the top-level frontend directory. Supply it to the backend image
as a named Docker build context. Changes to either directory trigger the same
workflow. TanStack Vue Query manages API request state. Vite emits a hashed bundle and index under
backend/api/static/compact. Django renders that generated index at the root and serves
the assets through the existing static path. Node runs during build and local
development. Keep Django admin, CSRF, public pages and API routes on this origin.

## Consequences

The UI ships with each backend image. Restart development after UI edits or
run npm run build in frontend. Playwright starts one application and
uses its isolated PostgreSQL database. Check both the page and the API.

TypeScript 6 is pinned because vue-tsc 3.4.3 imports a compiler entry point
that TypeScript 7.1.2 no longer exports. Check both tools together on upgrade.

## Alternatives considered

A separate frontend image adds routing and release coordination. Adding an
optional build to the Django-only template would double its test combinations.
