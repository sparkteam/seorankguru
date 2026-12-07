# SEORankGuru — Wayback archive (static mirror)

Static HTML recovered from the [Internet Archive Wayback Machine](https://web.archive.org/) for **seorankguru.com** (WordPress / GeneratePress).

## Important: the link you shared

| Snapshot | URL | Notes |
|----------|-----|--------|
| **Your link** (2026-12-07) | https://web.archive.org/web/20261207202232/https://seorankguru.com/ | **Not the real site** — archived HTML is a “One moment, please…” gate that reloads and redirects (site compromise / malware at capture time). |
| **Source used for this repo** | https://web.archive.org/web/20260208233729/https://seorankguru.com/ | Last **clean** homepage capture before that redirect (Feb 8, 2026). |

## What’s in this repo

- `site/` — mirrored pages (HTML). Homepage and several posts/pages are included; the full mirror was **interrupted** when archive.org became unreachable from the build environment.
- `scripts/mirror-wayback.mjs` — Node mirror (fixed snapshot `20260208233729`, sitemap-driven).
- `scripts/retry-failed-pages.ps1` — PowerShell retry for missing pages.

This is a **static backup**, not a runnable WordPress install. CSS/images still point at `seorankguru.com` / Wayback unless you complete the asset mirror.

## Finish the mirror (when archive.org is reachable)

```powershell
node scripts/mirror-wayback.mjs
# or only fill gaps:
powershell -ExecutionPolicy Bypass -File scripts/retry-failed-pages.ps1
```

Then commit and push.

## View locally

Open `site/index.html` in a browser, or serve the folder:

```powershell
npx --yes serve site
```

For a faithful render, open the Wayback URL above instead.

## License / rights

Content and branding belong to SEORankGuru. This repo is for backup and recovery only.