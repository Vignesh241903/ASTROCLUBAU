# Astroclub AU — Official Website (Revamped)

Official website of the **Astronomy and Planetary Science Club (Astroclub AU)**, College of Engineering, Guindy (Anna University).

## Design System
Revamped end-to-end using the **Spaced — To Space & Back** visual system:
- **Palette:** Deep space `#040812`, midnight navy cards `#0C1524`, crisp white `#FFFFFF` editorial sections, `#1C2E46` navy body text, `#5B769B` slate secondary text, `#EDEDEF` ghost watermarks, and `#EF480E` orange-red stepped dividers & CTAs.
- **Typography:** `Anton` (display headings & watermarks), `Roboto Condensed` (stacked hero headline & uppercase buttons), `Roboto` (body & UI), loaded via `next/font/google`.

## Updating Club Content (For Future Batches)
All club content is centralized in `src/data/` so you do not need to edit page layouts:
- `src/data/team.js` — Yearly team roster, roles, taglines, and photo paths
- `src/data/events.js` — Events & workshops list with categories and images
- `src/data/newsletters.js` — Monthly Google Drive newsletter editions
- `src/data/projects.js` — Student project showcase entries
- `src/data/site.js` — Contact info, social links, and navigation items

## Local Development
```bash
npm run dev
```
Ensure `NEXT_PUBLIC_NASA_API_KEY` is set in `.env.local` for NASA APOD (falls back to `DEMO_KEY` if unset).
