# ALJAZEER Studio — Premium 3D Web POC

This package is the implementation input for VS Code + Claude Code.

## Goal
Build a production-quality proof of concept for **ALJAZEER Studio**, a premium web-development / digital-experience company.

Primary visual reference:
https://www.12.studio/

The goal is NOT to clone the reference. Extract its level of art direction, interaction quality, 3D/WebGL ambition, editorial typography and technical polish, then create an original ALJAZEER identity.

## POC definition
The POC should feel like a real premium agency website, not a wireframe or throwaway demo.

POC must include:
- responsive homepage
- 3D/WebGL hero/world
- scroll-driven scene choreography
- premium typography
- services experience
- selected work experience
- studio/about section
- final CTA
- functional navigation
- mobile fallback/reduced scene
- SEO/accessibility/performance foundations
- reusable component architecture

## Important
Read `CLAUDE.md` first.
Then read `docs/MASTER_SPEC.md`.
Use the remaining documents only when needed.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint && npm run typecheck
```

## Deploy (Vercel)
Import the repository in Vercel; no configuration is required. Optional environment variables are documented in `.env.example`:
- `NEXT_PUBLIC_SITE_URL` — canonical/OG base URL (falls back to the Vercel production URL).
- `CONTACT_WEBHOOK_URL` — where contact enquiries are POSTed. Without it, the live form reports that it is not connected (no fake success).
