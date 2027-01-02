# The Rift Website

The website for The Rift Minecraft SMP: an Angular app with server rendering
(versions in [`package.json`](./package.json)). UI components build on Angular
Aria.

## Requirements

- **Node.js** at the version in [`.nvmrc`](./.nvmrc) and **npm 11+** (npm 10
  can't resolve the Angular dependencies)
- [**The Rift API**](https://github.com/jason-liu-se/the-rift-web-server) for
  news, gallery, downloads, map seasons, and admin login, and **BlueMap** for
  the map pages. Neither is started by this repo; other pages work without them.
- [**The contact Worker**](https://github.com/jason-liu-se/the-rift-contact-worker)
  to send the contact form. Locally, run it with `npm run dev` in its repo:
  `npm start` passes `/api/contact` to port 8787 (`proxy.conf.json`), and both
  use Turnstile's test keys.

## Getting started

```bash
npm ci
npm start   # http://localhost:4200
```

## Environment variables

Set these in a `.env` file in the repo root. The URLs have development defaults,
so only production needs them.

| Variable                | Required for                          | Sets                                                         |
| ----------------------- | ------------------------------------- | ------------------------------------------------------------ |
| `PUBLIC_API_URL`        | `npm run build`, `npm run start:prod` | The Rift API's base URL                                      |
| `PUBLIC_BLUEMAP_URL`    | `npm run build`, `npm run start:prod` | BlueMap's base URL                                           |
| `PUBLIC_SITE_URL`       | `npm run build`, `npm run start:prod` | This site's public URL (canonical links, sitemap)            |
| `LOCAL_WEB_SERVER_PATH` | `npm run api:sync`                    | Your web-server checkout (see [API contract](#api-contract)) |

Prefix a `PUBLIC_` variable with `DEV_` or `PROD_` to set it for one environment
only:

```bash
DEV_PUBLIC_API_URL=http://localhost:4000
DEV_PUBLIC_BLUEMAP_URL=http://localhost:4002
PROD_PUBLIC_API_URL=https://api.example.com
PROD_PUBLIC_BLUEMAP_URL=https://map.example.com
PROD_PUBLIC_SITE_URL=https://www.example.com
LOCAL_WEB_SERVER_PATH=../web-server
```

How these become `environment.*`, and how to add one:
[environment-variables.md](./.claude/rules/environment-variables.md).

## Commands

| Command                   | What it does                                                                |
| ------------------------- | --------------------------------------------------------------------------- |
| `npm start`               | Dev server with the development URLs                                        |
| `npm run start:prod`      | Dev server with the production build and URLs                               |
| `npm run build`           | Production build (output path in `angular.json`)                            |
| `npm run preview`         | Production build run in the local Cloudflare Worker (http://localhost:8787) |
| `npm test`                | Unit tests (`-- --watch=false` for one run)                                 |
| `npm run e2e` / `e2e:ui`  | End-to-end and accessibility tests                                          |
| `npm run lint` / `format` | ESLint / Prettier                                                           |
| `npm run env`             | Regenerate `src/environments/` and crawler files                            |

`npm ci`, `start`, `build`, `test`, and `e2e` run `npm run env` first; run it
yourself after editing `.env` if you call `ng` directly.

## Testing

```bash
npm test -- --include <path/to/spec>                     # one unit test file
npx playwright install chromium                          # once, before e2e (--with-deps on Linux/WSL)
npm run e2e -- e2e/keyboard.spec.ts --project=desktop    # one e2e file, one device
```

The e2e tests mock the API and BlueMap, so neither needs to be running. Stop
anything on port 4200 or the development API port first, or pick other ports
with `E2E_PORT` and `DEV_PUBLIC_API_URL`. Details:
[testing.md](./.claude/rules/testing.md).

New git worktrees get `.env` copied in by Claude Code (`.worktreeinclude`); run
`npm ci` in each.

## Project structure

```text
src/
├── app/
│   ├── core/         App-wide singletons; imports only core and shared
│   │   ├── api/      API types (api-*.ts synced from web-server), status, caching
│   │   ├── auth/     Session, login guards, token refresh
│   │   ├── config/   Tunable values (links, page sizes, limits)
│   │   ├── contact/  Sends the contact form to the contact Worker
│   │   ├── layout/   Shell every route renders (page template, navbar, footer)
│   │   ├── seo/      Page titles, meta tags, and structured data
│   │   └── theme/    The light or dark theme
│   ├── shared/       Reusable UI (ui/) and pure utilities (utils/), no business logic
│   ├── features/     One folder per product area: its pages, their children, its services
│   │   └── admin/    Admin tools; may import public features to preview them
│   ├── testing/      Unit test helpers and API fixtures
│   ├── app.routes.ts          Routes
│   └── app.routes.server.ts   Server routes, from each route's render mode
├── assets/           Images, versioned by name (see below)
├── environments/     Generated from .env; don't edit
├── fonts/            Self-hosted fonts and their licences
├── _*.scss           Shared styles, including the redesign's base mixins
└── server.ts         Server request handler
e2e/                  Playwright tests
scripts/              Environment, API contract, and crawler file scripts
bluemap/              Script to install in BlueMap (see BlueMap)
public/               Copied to the site root
```

Rendering and SEO are explained in [rendering.md](./.claude/docs/rendering.md)
and [seo.md](./.claude/rules/seo.md).

Browsers and Cloudflare cache `src/assets` files for a year (`public/_headers`),
so a file never changes once deployed: replace one by adding the next version
(`spawn-walkway-1.v2.webp`) and pointing the code at it.

## Deployment

The site runs as a Cloudflare Worker (`wrangler.jsonc`). A Cron Trigger pings
the API's `/health` endpoint so its free-tier host doesn't sleep.

Setup:

1. In the Cloudflare dashboard, create a Worker from this repo (Workers Builds).
   Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
   Production branch: `main`.
2. Add the build variables `PROD_PUBLIC_API_URL`, `PROD_PUBLIC_BLUEMAP_URL`, and
   `PROD_PUBLIC_SITE_URL` (the exact production URL, with `https://` and no
   trailing slash).
3. Add the custom domain to the Worker, and redirect the other host (`www` or
   the bare domain) to it with a Cloudflare redirect rule.
4. The API must use HTTPS, be reachable from Cloudflare (pages are rendered
   there), and allow the site's origin in CORS (its `FRONTEND_URL`). For admin
   login, it must also be on the same site (e.g. `api.<domain>`), since its
   session cookies are `SameSite=Lax`. BlueMap must use HTTPS and allow the site
   to embed it (`X-Frame-Options` / `frame-ancestors`).
5. Turn on image transformations for the zone (Images > Transformations), and
   allow the hosts the API's images come from under Sources. Images use them
   through `OptimizedImage` (`src/app/shared/ui/optimized-image/`), as WebP at
   three widths (`src/app/core/config/images.ts`). On the Free plan, once the
   month's 5,000 unique transformations are used, new ones fail and the
   component shows the original file instead. PNG and JPEG uploads are converted
   to lossless WebP in the browser first (`convertToWebp`), as Cloudflare times
   out resizing large PNGs; a JPEG is kept when that isn't smaller.
6. Add a Cache Rule (Caching > Cache Rules) for URI paths starting with
   `/assets/`: eligible for cache, Edge TTL "Ignore cache-control header and use
   this TTL", 1 year. It keeps the files and their resized copies at the edge
   even if their headers change.
7. Verify the domain in Google Search Console, submit
   `https://<domain>/sitemap.xml`, and import the site into Bing Webmaster
   Tools.

## BlueMap

The map viewer (`/map/viewer`) embeds BlueMap with BlueMap's own URL fragment.
For the site's URL to follow the map as visitors move around or switch maps,
BlueMap must run [`bluemap/url-sync.js`](./bluemap/url-sync.js), which sends its
fragment to the embedding page:

1. Copy `url-sync.js` into BlueMap's web root (`webroot` in `webapp.conf`,
   `bluemap/web` by default).
2. List it in `webapp.conf`: `scripts: ["url-sync.js"]`.
3. Re-render BlueMap webapp (`java -jar bluemap-cli.jar -g`).

Without it the map still works, but the site's URL keeps the view it opened
with.

## CI/CD

- **CI** (`.github/workflows/ci.yml`): every pull request and push to `main`
  runs lint, the format check, unit tests, and the production build (with
  placeholder URLs). E2e tests run only locally.
- **CD**: Workers Builds deploys `main` on every push, without running those
  checks. Make the CI `check` job a required status check on `main` (GitHub
  branch protection) so only passing code gets there.

## API contract

The API's request and response types are owned by the
[web-server repo](https://github.com/jason-liu-se/the-rift-web-server). This
repo keeps a verbatim copy of each `api-*.ts` file in its `src/contract/` in
`src/app/core/api/` (`api-requests.ts`, `api-responses.ts`); don't edit them.
Set `LOCAL_WEB_SERVER_PATH` to your web-server checkout, then:

```bash
npm run api:sync    # copy the server's current contract here
npm run api:check   # fail if the copy is out of date (runs before tests)
```

Without `LOCAL_WEB_SERVER_PATH` (e.g. in CI), `api:check` warns and skips.

## Troubleshooting

| Problem                               | Check                                                                                                                |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| News or gallery is empty              | The API is running at the development `API_URL`                                                                      |
| Map pages are blank                   | BlueMap is running at the development `BLUEMAP_URL` and its map ids match the API's `worldId`s                       |
| Map viewer URL doesn't follow the map | `url-sync.js` is installed in BlueMap (see BlueMap) and `BLUEMAP_URL` has BlueMap's exact origin (`https` vs `http`) |
| `Not set: ...`                        | A variable is set for one environment only, or a production one is missing                                           |
| A `.env` value is ignored             | Its name must start with `PUBLIC_`, `DEV_PUBLIC_`, or `PROD_PUBLIC_`                                                 |
| `api-contract: ... not found`         | `LOCAL_WEB_SERVER_PATH` points to the web-server repo's root folder                                                  |

## Claude Code

Shared setup is in [`CLAUDE.md`](./CLAUDE.md), [`.claude/`](./.claude/), and
[`.mcp.json`](./.mcp.json); put personal overrides in
`.claude/settings.local.json`.
