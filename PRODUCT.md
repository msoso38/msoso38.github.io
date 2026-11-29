# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 5, static output, TypeScript, zero UI framework. Deployed to GitHub Pages through `.github/workflows/deploy.yml`. Canonical domain: `https://www.marceaub.lat`.

## Users

Marceau B, the site owner, and people he shares links with: friends, collaborators, and anyone looking for a self-hosted service. They arrive from a direct link, usually on a phone or a desktop browser, and want to know one of two things fast: is the home server up, and where do I open a service or project?

## Product Purpose

A single public page for a personal home server and the projects around it. It reports the live state of the host and Grafana, lists the self-hosted services with their real endpoints, and indexes the owner's projects. Success means a visitor can read the host state and reach the right service in under ten seconds.

## Positioning

This is not a product landing page or a generic link-in-bio. It is a working status board for one named machine, `server.marceaub.lat`, with real subdomains, real service names, and honest health states. It stays small, fast, and dependency-light.

## Operating Context

The host runs its services on separate HTTPS subdomains under `marceaub.lat`: Grafana, Jellyfin, Dispatcharr, AIOStreams, PufferPanel, Dockge, and ntfy. Grafana exposes `https://grafana.marceaub.lat/api/health` with CORS allowed for `https://www.marceaub.lat`. The host status endpoint is `https://server.marceaub.lat/status`, returns plain text, and currently sends no CORS header. The site must not imply a service is online when the browser cannot verify it.

Some services on the host are private. They are excluded from this public site and from this repository.

## Capabilities and Constraints

- Static site. No server runtime for the public page.
- Live Grafana health check in the browser, strict `fetch` with `AbortController` and a timeout.
- Host check only when the endpoint is readable through CORS. Otherwise show `Status unavailable` with a link to the host status endpoint.
- Service rows link to Grafana, Jellyfin, Dispatcharr, AIOStreams, PufferPanel, Dockge, and ntfy on their own subdomains.
- Projects: Vitrax Project, Arexio Launcher, Arexio Texture Pack. Linked to their GitHub repositories because the legacy `*.arexio.ml` domains no longer resolve.
- Gallery is omitted until real server photos exist. A commented placeholder stays in `src/data/site.ts`.
- No analytics, no trackers, no third-party runtime requests.
- Legacy URLs must keep working: `/` remains the home page.

## Brand Commitments

- Name: Marceau B / Msoso38.
- Existing mark: geometric `M` logo in `docs/images/logo.svg`. Preserve the mark, redraw in SVG if needed.
- Voice: plain, factual, technical. No hype, no marketing filler.
- Licence: MIT, 2022 Msoso38.
- Google site verification file `googlee5d3c92361220e86.html` must stay available at the site root.

## Evidence on Hand

- Service list and URLs: `~/claude_server/dns/marceaub-subdomains*.txt`, plus live endpoint probes on 2026-11-29. Every listed service returned HTTP 200 at its subdomain.
- Removed on migration: services whose legacy port or hostname no longer answers.
- Live domain: `https://www.marceaub.lat` served by GitHub Pages from `docs/`.
- Dead domain: root `CNAME` points to `marceaub.me`, which does not resolve.
- Legacy project links in root `index.html`.
- Real logo at `docs/images/logo.svg`.
- No real server photos in the repository. Gallery must not use stock images.

## Product Principles

1. Tell the truth about state. Unknown is not online.
2. Put the machine first. Status, host, and services before biography.
3. Make the next action obvious. Every service row leads somewhere real.
4. Stay light. Static output, local assets, no trackers.
5. Keep the owner's voice. Specific names, ports, and projects, not generic copy.

## Accessibility & Inclusion

Keyboard reachable for every action. Visible focus. Status conveyed by text and icon, not color alone. Status changes announced politely. AA contrast for body text. `prefers-reduced-motion` respected. Responsive from 320px up.
