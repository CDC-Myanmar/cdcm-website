# CDCM Website

Static website for Career Development Center Myanmar (CDCM). No build step.

## Before launch
1. Edit `js/config.js`: set `formEndpoint` (form service URL), `contactEmail`, social URLs.
2. Review `privacy.html` with a qualified adviser.
3. Replace placeholder claims only with facts you can support (partners, results).

## Deploy on Cloudflare Pages
- Framework preset: None
- Build command: (empty)
- Build output directory: `/`

## Notes
- English/Myanmar toggle uses `data-my` attributes.
- Forms POST JSON to `formEndpoint`; no data is stored in this repo.
