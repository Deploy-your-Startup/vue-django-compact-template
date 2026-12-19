# Deploy your Startup — Vue + Django Compact template

A versioned Copier template for Django + FastAPI services, maintained through
startup CLI. The generated project lives under `template/`; instructions for
maintainers and the source projects are in [TEMPLATE.md](TEMPLATE.md).

Follow the [public prerequisites](https://deploy-your-startup.com/get-started)
first: macOS, Chrome, GitHub, Hetzner Cloud and an owned domain. Servers and
domains are billed directly by their providers. Then install and verify the CLI:

```bash
curl -fsSL https://deploy-your-startup.com/install.sh | bash
gh auth login -h github.com -p https -s repo,workflow,read:packages,write:packages
gh auth setup-git
startup doctor
startup bootstrap --kind fullstack --provider hetzner --domain-owned \
  --project-name my-startup --base-domain example.com \
  --template https://github.com/Deploy-your-Startup/vue-django-compact-template.git \
  --without-auth
```

Use your own project name and domain. Verify GitHub Actions, DNS, HTTPS and the
application health before calling the first deployment complete. Generated
projects call `Deploy-your-Startup/deploy` (`deploy_repository`, or a fork) and are
pinned to one of its releases (`deploy_ref`); `startup update` moves a project to a
newer release and `startup template update` updates application files.

This repository is not an application checkout. Generate a test project before
running its service tasks. CI generates the project and checks backend lint,
backend tests and the Playwright browser smoke test.

The generated project's deployment version is configured once in
`.github/workflows/startup.yml`. Other workflows and local CLI operations use
that reference. `startup update` changes it; no separate role pin or checksum
files are required. A successful Actions deployment run records execution.

The CLI selects its tested template release by default for built-in templates.
Use `--template-version`
to select another published release deliberately. Single-version deployment
requires CLI v0.1.52 or newer.

## Startup Factory

Each generated project declares its available commands and resources in
[startup-interface.yaml](template/startup-interface.yaml). Configure individual
Hub stations in [factory.yaml](template/factory.yaml). Copier preserves both
files on update. See [ADR 0012](template/docs/architecture/0012-startup-factory.md)
for worker requirements and acceptance.

## Vue build

Vue 3 and TypeScript live in frontend. The backend Dockerfile builds
the UI in a Node stage and ships its static output with Django. PostgreSQL
runs separately. Use Node 24 for local development. The browser test starts
one server, builds the frontend and exercises the live API.

The connection button demonstrates TanStack Vue Query. In `frontend`,
`main.ts` registers the shared client from `queryClient.ts`. The component
calls `useHealth(false)` and triggers `refetch()` on click. Use `useHealth()`
to load on mount. The composable owns the query key and passes the cancellation
signal to `services/backend.ts`, which checks the same-origin response from
`GET /api/health`. Each click makes one attempt, even offline.

The top-level `frontend/` and `backend/` directories ship in one image.
From the project root, run `mise run frontend:build` for the Vue bundle or
`docker build --build-context frontend=./frontend ./backend` for the image.
The backend workflow watches both directories. The connection check uses
TanStack Vue Query and the same-origin `/api/health` endpoint.
