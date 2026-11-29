---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Home

## Scope

Single page: `/`. Public home server hub for Marceau B. Mode: Operate.

## Audience and job

Owner and people he shares links with. They arrive to answer: is `server.marceaub.lat` up, and where do I open Grafana, Jellyfin, Dispatcharr, AIOStreams, PufferPanel, Dockge, ntfy, or a project? Success: host state read and target service reached in under ten seconds.

## Action and content

Primary action: refresh the live health check. Secondary: open a service. Content: host status, Grafana health, seven service rows with their HTTPS subdomains, three project rows, MIT footer. No gallery until real photos exist. No analytics.

## Constraints

Static Astro output. Strict browser health checks with `AbortController`. No fake online state. Host status endpoint returns 200 with an ACAO header for the canonical origin, so it reports Online; show `Unavailable` with a link only when unreadable. Grafana endpoint allows the canonical origin. Keyboard, AA contrast, reduced motion, 320px minimum. Canonical `https://www.marceaub.lat`.

## Direction contract

THESIS: A working status board for one named machine, laid out like a page from a home lab field manual: cool concrete ground, one ink status panel, patch-panel service rows. It refuses the SaaS card grid, the dark neon console, and the marketing hero.

OWN-WORLD: Concrete `#E9EBE6`, ink `#101619`, steel `#5B666B`, cobalt `#2447D8`, mint `#17A67B`, signal `#FF5C35`, alert `#D7263D`. Archivo for display and UI, Chivo Mono only for machine data: hostnames, ports, timestamps, state values. Hairline rules, dense rows, rectangular controls, no decorative gradients or glass. The ink status panel is the one saturated field; mint, signal, and alert appear only as state.

STORY: The visitor sees whether the host and Grafana answer, understands what each service is for, and leaves through the right link. Nothing claims more than the browser can verify.

FIRST VIEWPORT: Sticky 64px header with the `M` mark, `Marceau B`, and three anchor links. Hero on a 12-column grid: left four columns carry `server.marceaub.lat` at display scale and one factual line; right eight columns are an ink panel with host state, Grafana state and response time, last-check time, and the primary `Refresh check` button. A thin fact row under the hero gives services, projects, and the canonical domain. The first viewport must read as a working board, not a poster.

FORM: seed: none (pinned). The approved brief pins the world and first surface: "Concept: home lab field manual / patch panel." plus the approved palette, Archivo and Chivo Mono, the ink status band, service rows, project index, and no gallery.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved decisions

None. Language: English, matching the live site. Projects included. Analytics removed. Gallery omitted.
