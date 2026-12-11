# Priyank Paran Kalita — Engineering Portfolio

Welcome to the source repository for my personal engineering portfolio.

I am **Priyank Paran Kalita**, a B.Tech **Electronics & Communication Engineering (ECE)** student at **Gauhati University Institute of Science and Technology (GUIST)** (`2025 – 2029`). This site documents my coursework, robotics simulations, digital/VLSI study notes, lab hardware work, and technical writing.

---

## What Visitors Will Find

- **Home (`#/`)**: Quick overview of who I am, education status, technical interests, resume access, experience highlights, skills, featured projects, latest notes, and public GitHub repositories.
- **About (`#/about`)**: Academic background, completed coursework, CBSE schooling, categorized skills & tools, and technical focus areas.
- **Experience (`#/experience`)**: Active competitions (including **e-Yantra Robotics Competition eYRC 2026–27 — Niti Vahan**), completed departmental internships (**GU ECE In-House Summer Internship**), and the **Certificates & Lab Showcase**.
- **Projects (`#/projects`)**: Simulation pipelines and hardware learning repositories, labeled honestly by current status (`In progress`, `Completed`, `Planned`).
- **Blog (`#/blog`)**: Technical notes on digital design, RTL verification, robotics simulation, and Linux tooling, with keyword search, topic filters, reading time estimates, Table of Contents, and copyable code snippets.
- **Now (`#/now`)**: Live engineering log of active simulations, RTL/EDA practice, academics, and systems workflows.
- **Resume & Contact (`#/contact`)**: In-browser PDF resume preview/download (`Priyank - Resume.pdf`) and direct contact links (`priyankparan.kalita@gmail.com`).

> **Zero-backend & lightweight**: Built entirely as static files (React + TypeScript + Vite + Tailwind CSS) with Light & Dark mode support, no tracking cookies, and no database or server secrets.

---

## Developer & Maintainer Guide

### 1. Project Structure

```text
├── public/
│   ├── certificates/                    # Optional PDF/image certificates & lab reports
│   ├── documents/Priyank - Resume.pdf   # Resume PDF shown in modal & download
│   ├── images/profile/profile.jpg       # Portrait photo
│   ├── images/og-preview.jpg            # Social share card (1200×630)
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── content/
│   │   ├── blog/*.md                    # Markdown blog posts
│   │   ├── certificates/*.md            # Markdown certificate & lab showcase entries
│   │   ├── experience/*.md              # Markdown competitions & internships
│   │   ├── projects/*.md                # Markdown project case studies
│   │   ├── now.md                       # Live /now engineering changelog
│   │   ├── profile.md                   # Bio, education, coursework, grades, resume/photo paths
│   │   ├── skills.md                    # Categorized skills & tools
│   │   └── social.md                    # Public profile links
│   ├── data/
│   │   ├── navigation.ts                # Header & footer nav links
│   │   ├── profile.ts                   # Loader for profile.md & experience/*.md
│   │   ├── projects.ts                  # Loader for projects/*.md
│   │   ├── skills.ts                    # Loader for skills.md
│   │   └── social-links.ts              # Loader for social.md
│   ├── components/                      # Header, Footer, ResumeModal, CertificatesShowcase, SafeImage, MarkdownRenderer, SEO
│   ├── pages/                           # Home, About, Experience, Projects, ProjectDetails, Blog, BlogPost, Now, Contact
│   ├── styles/                          # CSS design tokens (variables.css) & global styles
│   └── utils/                           # Hash router, blog/certificate/now loaders, GitHub API client, asset URL resolver, theme
└── .github/workflows/deploy.yml         # Automated GitHub Pages build & deploy
```

### 2. Local Development

Requires **Node.js 20+** and **npm**:

```bash
npm install
npm run dev      # Starts dev server at http://localhost:3000
```

Run checks before pushing:

```bash
npm run lint     # TypeScript type-check (tsc --noEmit)
npm run build    # Builds production static files into dist/
```

### 3. Updating Content (Markdown-Only)

All site content lives under `src/content/` so you can update everything by editing plain Markdown files and pushing to `main`. See **[CONTENT_GUIDE.md](./CONTENT_GUIDE.md)** for full copy-paste templates and frontmatter fields.

- **Bio, Education, Grades, Coursework, Interests, Resume/Photo paths**: Edit `src/content/profile.md`.
- **Competitions & Internships**: Add or edit `.md` files in `src/content/experience/` (start from `experience-template.md`).
- **Skills & Tools**: Edit `src/content/skills.md` (`## Category`, `> summary`, `- item`).
- **Social Links**: Edit `src/content/social.md` (leave `url:` blank to hide an entry).
- **Projects**: Add or edit `.md` files in `src/content/projects/` (start from `draft-project-template.md`; optional screenshots go in `public/images/projects/<slug>/`).
- **Certificates & Lab Showcase**: Drop PDFs/images into `public/certificates/` and add a `.md` entry in `src/content/certificates/` (start from `certificate-template.md`, set `draft: false` to publish).
- **Engineering Log (`/now`)**: Edit `src/content/now.md`.
- **Resume / Portrait**: Replace `public/documents/Priyank - Resume.pdf` or `public/images/profile/profile.jpg` using the same filenames.
- **New Blog Post**: Add a `.md` file in `src/content/blog/` with frontmatter:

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

Write your post here. Use `##` and `###` headings to populate the automatic Table of Contents.
```

Set `draft: false` when ready to publish.

### 4. Deployment & Custom Domains

- **GitHub Pages (Free)**: Push to `main`, ensure **Settings → Pages → Source** is set to **GitHub Actions**, and `.github/workflows/deploy.yml` builds and publishes `dist/`. `vite.config.ts` automatically picks `/` for `<user>.github.io` repos or `/<repo>/` for project repos (like `Website`).
- **Custom Domain**: If you connect a custom domain in **Settings → Pages → Custom domain** (or host on Cloudflare Pages / Vercel / Netlify), update `vite.config.ts` so `base` is always `'/'`.