# Categorized Skills Directory — Website

Searchable website built from `skills_categories.pdf` (101 pages, 17,433 skills across 15 categories).

## What's inside
- `index.html`, `styles.css`, `app.js` — the site (no build step, no framework)
- `data.json` — 14,086 unique skill names extracted from the PDF (17,509 entries recovered, PDF states 17,433 — duplicates included in the PDF count)
- `skills-categories.pdf` — the original PDF, downloadable from the site
- `render.yaml` — Render static-site config

## Run locally
```bash
cd site
python3 -m http.server 8000
# open http://localhost:8000
```

## Host on Render (free static site)
1. Push this folder to a GitHub repo.
2. In Render: New → Static Site → pick the repo → Publish directory `.` → Deploy.
3. Or use the Render Blueprint: New → Blueprint → pick the repo containing `render.yaml`.

## Host anywhere else
Any static host works (Netlify, Vercel, GitHub Pages, Cloudflare Pages): upload the whole folder, no build command needed.
