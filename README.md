# Portfolio-1 — Atharva Shrikhande (Atelier)

Static Astro portfolio matching the **Atelier** design: dark full-bleed hero, chartreuse accents, live canvas starfield/meteors (with reduced-motion fallback). Built for GitHub Pages at:

**https://shrik2404.github.io/Portfolio-1/**

## Local development

```bash
cd site   # or repo root once this folder is the git root
npm install
npm run dev
```

Open the URL Astro prints (usually `http://localhost:4321/Portfolio-1/`).

Other scripts:

```bash
npm run build    # static output → dist/
npm run preview  # serve dist locally
```

## Content you can edit

| File | What it controls |
|------|------------------|
| `src/data/site.json` | Name, tagline, nav, CTAs, email, footer |
| `src/data/work.json` | Selected work items (title, summary, meta, images) |
| `src/content/about.md` | About section (frontmatter + paragraphs) |
| `src/styles/global.css` | Atelier tokens and layout |
| `src/scripts/starfield.js` | Starfield / meteors + `?still=1` / reduced-motion |

## Push to GitHub (`Shrik2404/Portfolio-1`)

When the repo is reachable and this folder is (or becomes) the repository root:

```bash
# from this site/ directory (or after copying its contents to the clone root)
git init   # only if starting fresh
git remote add origin https://github.com/Shrik2404/Portfolio-1.git
git add .
git commit -m "Add Atelier Astro portfolio"
git branch -M main
git push -u origin main
```

Then on GitHub:

1. **Settings → Pages → Build and deployment → Source:** GitHub Actions  
2. Ensure the `Deploy to GitHub Pages` workflow (`.github/workflows/deploy.yml`) runs on `main`  
3. Site URL: `https://shrik2404.github.io/Portfolio-1/`

`astro.config.mjs` already sets `site` and `base: '/Portfolio-1/'` for that project Pages path.

## Design notes

- Visual direction from the Atelier concept (`docs/concepts/02-atelier.html` in the Project store).  
- Prefer `prefers-reduced-motion: reduce`, or append `?still=1`, for a static starfield with one calm streak.
