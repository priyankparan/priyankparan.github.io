# Priyank Paran Kalita — Engineering Portfolio

Static, frontend-only engineering portfolio built with React, TypeScript, and Vite for deployment to GitHub Pages (`priyankparan.github.io`).

## Features

- **Pages**: Home (`#/`), About (`#/about`), Experience (`#/experience`), Projects (`#/projects`), Project Details (`#/projects/:slug`), Blog (`#/blog`), Article Reader (`#/blog/:slug`), and Contact (`#/contact`).
- **GitHub Pages Safe Routing**: Uses hash-based routing (`#/...`) and `base: '/'` in `vite.config.ts` so page refreshes on nested routes never return 404 errors.
- **Unauthenticated GitHub Integration**: Fetches public repositories directly from the public GitHub REST API without any token, secret, or backend server, with `sessionStorage` caching and graceful fallback states.
- **Markdown Blog**: Articles under `src/content/blog/` support YAML frontmatter (`title`, `date`, `description`, `tags`, `draft`) and safe React rendering.

## Local Development

```bash
npm install
npm run dev
```

Verify TypeScript and production output:

```bash
npm run lint
npm run build
```

## Updating Content

- **Profile, education, interests, GitHub username, placeholder email**: edit `src/data/profile.ts`.
- **Social links**: edit `src/data/social-links.ts`.
- **Skills**: edit `src/data/skills.ts`.
- **Projects**: add or update entries in `src/data/projects.ts` and place optional screenshots under `public/images/projects/<slug>/`.
- **Resume PDF**: replace `public/documents/Priyank - Resume.pdf` (or update `resumePath` in `src/data/profile.ts`).
- **Profile photo**: place your portrait at `public/images/profile/profile.jpg`.
- **Blog posts**: create a new `.md` file under `src/content/blog/` with frontmatter:

```markdown
---
title: "My Note Title"
date: "2026-12-30"
description: "Short summary of the article."
tags:
  - Digital Electronics
  - VLSI
draft: true
---
```

Set `draft: true` while writing; change it to `false` when ready to publish.

## GitHub Pages Deployment

1. Push this repository to `priyankparan/priyankparan.github.io` (make sure `package-lock.json` is committed so `npm ci` runs in GitHub Actions).
2. Open **Settings → Pages** in the repository and set **Source** to **GitHub Actions**.
3. Pushes to `main` automatically run `.github/workflows/deploy.yml` and publish `dist/`.