# marceaub.lat

Public home server page for Marceau B. Live status for `server.marceaub.lat`, links to self-hosted services, and an index of projects.

## Stack

- Astro 5, static output
- TypeScript
- No UI framework
- Deployed to GitHub Pages through GitHub Actions
- Canonical domain: `https://www.marceaub.lat`

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
npm run check
```

`npm run build` runs `astro check` before the static build.

## Structure

```text
src/
  components/     Header, status board, service rows, project index, footer
  data/site.ts    Services, projects, health endpoints, domain settings
  layouts/Base.astro
  pages/index.astro
  styles/         tokens, base, components
public/           CNAME, logo, OG image, robots, sitemap, verification file
.github/workflows/deploy.yml
```

## Services

Each service runs on its own HTTPS subdomain:

```text
grafana.marceaub.lat
jellyfin.marceaub.lat
dispatcharr.marceaub.lat
aiostreams.marceaub.lat
pufferpanel.marceaub.lat
dockge.marceaub.lat
ntfy.marceaub.lat
```

Source of truth for DNS: `~/claude_server/dns/marceaub-subdomains.txt`. Private services are intentionally excluded from this repository and from the public list.

## Editing content

Edit `src/data/site.ts`:

- `services`: name, role, subdomain, URL. Order in this array is render order.
- `projects`: name, kind, URL
- `health`: host and Grafana check endpoints
- `refreshMs`: automatic check interval
- `gallery`: empty by default. Add real server photos and render a section when they exist.

The gallery is intentionally omitted. Do not use stock images.

Project rows point to the GitHub repositories. The old `*.arexio.ml` project domains no longer resolve, so the legacy GitHub Pages project links were replaced.

## Health checks

Two checks run in the browser, each with `AbortController` and a 6s timeout, `cache: 'no-store'`, and `credentials: 'omit'`.

- Host: `https://server.marceaub.lat/status` returns `200` and `text/plain` with body `ok`, and sends `Access-Control-Allow-Origin: https://www.marceaub.lat`. The cell shows `Online` and the body text.
- Grafana: `https://grafana.marceaub.lat/api/health` returns JSON and allows the canonical origin. The cell shows `Online` when `database` is `ok`.

Any other outcome is reported as itself: `Offline` on a non-2xx or network failure, `Degraded` on an unexpected body, `Unavailable` when the browser cannot read the response. An opaque `no-cors` response is never treated as online, and the code uses `mode: 'cors'` only.

## Deployment

1. Push to `main`.
2. In GitHub, set Pages source to `GitHub Actions`.
3. The workflow builds `dist/` and deploys it.
4. `public/CNAME` keeps the custom domain.

## Licence

MIT, 2022 Marceau B. See `LICENCE.md`.
