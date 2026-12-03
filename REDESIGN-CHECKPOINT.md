# Portfolio redesign — saved checkpoint

Implemented six responsive pages with the requested monochrome palette, Space Grotesk / Inter, persistent navigation, reduced-motion support, and clearly labeled screenshot/portrait placeholders. Existing repository LinkedIn URL retained; it was not invented. Education and experience come from the original site. No downloadable résumé was present.

Steam demo: independent Node service; fixed Steam upstream hosts; input validation; 8-second upstream timeout; five-minute bounded cache; duplicate request coalescing; per-client and global request limits; sanitized upstream failures; graceful absent-key response; no database access. Search and achievement/global completion are implemented. Public-profile progress and detailed game descriptions are not implemented in this checkpoint.

## Verification completed
- `node --test steam/server.test.cjs`: missing-key handling, invalid game IDs, short searches, unknown paths, method restrictions and rate limiting pass.
- `node scripts/check-pages.cjs`: all six pages, navigation and local links/assets pass.
- `node --check assets/demo.js`: passes.
- `git diff --check`: passes.
- Existing deployment workflow, proxy routes, release script and site Compose configuration are unchanged.

## Required before committing/pushing main
- Start Docker and build/test both images. Docker daemon is unavailable in this workspace.
- Run `python scripts/validate.py` with a working Python installation; the Windows Python alias is unavailable here.
- Browser-check desktop/mobile, focus navigation and reduced motion.
- Verify current live `/rag/` routing and smoke test before/after. No RAG configuration or app exists in this checkout. Do not overwrite the server's live routing configuration with the repository example.
- Check external project and LinkedIn links. LinkedIn was inherited from the repository, not independently verified.
- Test Steam with a real server-side key; no key was supplied or accessed.

## Optional Steam service setup (after QA)
Requires Docker Compose 2.24 or later for optional env files. Store `STEAM_API_KEY=...` in `/etc/portfolio/steam.env` with root ownership and mode 600. The operator running Compose must be able to read it. Do not put the key in this repository or frontend assets.

Build with `docker compose -f deploy/steam.yaml build`, then start this separate service with `docker compose -f deploy/steam.yaml up -d`. The optional env file allows startup before configuration. Restart/recreate after adding the key. Merge the narrowly scoped router in `deploy/steam-routes.example.yaml` into the EXISTING live proxy configuration only after confirming its current RAG routes. Do not replace that file wholesale. The API remains gracefully unavailable on the frontend until routing is installed.

The existing main-branch pipeline can deploy on push when DEPLOY_ENABLED=true. Therefore this checkpoint is saved locally on main, uncommitted and unpushed, until the requested deployment and RAG checks can be completed. No deployment was attempted.

## Docker verification update
Docker Desktop was started and the previous Docker blocker is resolved.
- Both portfolio and Steam images build successfully.
- All six pages and both shared assets return HTTP 200 and exactly match source content in the running portfolio image.
- Revision endpoint and nginx configuration pass.
- Existing site/proxy and optional Steam Compose configurations validate.
- Original Python validator passes inside Python 3.13 container.
- Steam tests pass on the deployment runtime (Node 22); container health and absent-key response verified.
- Desktop homepage visually inspected; mobile navigation/demo checked at 390px with no horizontal overflow. The disconnected API message displays correctly before a proxy route is installed.
- Production HTTPS connection was reset; SSH to the documented server timed out. Live RAG verification is still blocked. No live server changes, push, or deployment occurred.

Earlier Docker/Python availability blockers above are superseded by these results. Live API-key testing, full browser interaction coverage, and live RAG routing verification remain outstanding.

## Publication authorization
The owner explicitly authorized publishing to main despite the school network preventing live server/RAG checks. Local image builds, HTTP checks, validators, and missing-key tests passed. Publishing the static portfolio uses the existing pipeline. The independent Steam service still requires server installation/routing and key configuration; committing its files does not install it on the server.
