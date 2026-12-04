# Techton-XD Site Scans (web edition)

Password-protected, view-only web version of the studio's walkable 3D site scans. Deployed on Vercel from this repo: every push to `main` redeploys.

## How it works
- `index.html`: the WebGL splat walkthrough (library, plans, anchors, hide UI, capture). No build step.
- `catalog.json`: sites, scans & where each scan's files live. `edits` holds the team's names & anchor points, synced from the private Claude page (the editing copy).
- `data/<scan>.json`: walkable heightmap & default anchors. `maps/*.jpg`: overhead plans. `scans/<scan>.glb`: the 3D scan (glTF point cloud, about 22 MB each).
- `middleware.js`: shared-password gate. Set `SITE_PASSWORD` in Vercel > Project > Settings > Environment Variables (Production), then redeploy. Visitors can use any name with that password.

## Updating
- New names or anchor points from the Claude page: ask Claude to "sync the web version". It copies the edits into `catalog.json` & pushes.
- New scan: add `scans/<id>.glb`, `data/<id>.json`, `maps/<id>.jpg` & a catalog entry, then push.
