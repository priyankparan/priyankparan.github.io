# Priyank Paran Kalita — Engineering Portfolio

Source repository for the personal engineering portfolio of **Priyank Paran Kalita**, a B.Tech **Electronics & Communication Engineering (ECE)** student at **Gauhati University Institute of Science and Technology (GUIST)** (`2025 – 2029`). The site documents coursework, robotics simulations, digital/VLSI study notes, lab hardware work, and technical writing.

---

## Sections

- **Home (`#/`)**: Overview of background, education, technical interests, resume access, experience highlights, skills, featured projects, latest notes, and public GitHub repositories.
- **About (`#/about`)**: Academic background, completed coursework, CBSE schooling, categorized skills & tools, and technical focus areas.
- **Experience (`#/experience`)**: Competitions (including **e-Yantra Robotics Competition eYRC 2026–27 — Niti Vahan**), departmental internships (**GU ECE In-House Summer Internship**), and the **Certificates & Lab Showcase**.
- **Projects (`#/projects`)**: Simulation pipelines and hardware learning repositories, labeled by current status (`In progress`, `Completed`, `Planned`).
- **Blog (`#/blog`)**: Technical notes on digital design, RTL verification, robotics simulation, and Linux tooling with keyword search, topic filters, reading-time estimates, Table of Contents, and copyable code snippets.
- **Now (`#/now`)**: Current engineering log of active simulations, RTL/EDA practice, academics, and systems work.
- **Resume & Contact (`#/contact`)**: In-browser PDF resume preview/download and direct contact link.

> **Static & lightweight**: Built with React, TypeScript, Vite, and Tailwind CSS with Light & Dark mode support, no tracking cookies, and no backend or database.

---

## Repository Structure

```text
├── public/
│   ├── certificates/                    # Certificate & lab report PDFs/images
│   ├── documents/Priyank - Resume.pdf   # Resume PDF shown in modal & download
│   ├── images/profile/profile.jpg       # Portrait photo
│   ├── images/og-preview.jpg            # Social share card (1200×630)
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── content/
│   │   ├── blog/*.md                    # Markdown blog posts
│   │   ├── certificates/*.md            # Certificate & lab showcase entries
│   │   ├── experience/*.md              # Competitions & internships
│   │   ├── projects/*.md                # Project case studies
│   │   ├── now.md                       # /now engineering log
│   │   ├── profile.md                   # Bio, education, coursework, grades, asset paths
│   │   ├── skills.md                    # Categorized skills & tools
│   │   └── social.md                    # Public profile links
│   ├── data/                            # Loaders for Markdown content & navigation
│   ├── components/                      # Header, Footer, ResumeModal, CertificatesShowcase, MarkdownRenderer, SEO
│   ├── pages/                           # Home, About, Experience, Projects, ProjectDetails, Blog, BlogPost, Now, Contact
│   ├── styles/                          # CSS design tokens & global styles
│   └── utils/                           # Hash router, content loaders, GitHub API client, asset URL resolver, theme
└── .github/workflows/deploy.yml         # Automated GitHub Pages build & deploy
```

---

## Running Locally

Requires **Node.js 20+** and **npm**:

```bash
git clone https://github.com/priyankparan/priyankparan.github.io.git
cd priyankparan.github.io
npm install
npm run dev      # Dev server at http://localhost:3000
```

Available checks and builds:

```bash
npm run lint     # TypeScript type-check (tsc --noEmit)
npm run build    # Production static build in dist/
```

Content is stored as Markdown under `src/content/`; see **[CONTENT_GUIDE.md](./CONTENT_GUIDE.md)** for schema and frontmatter details.

---

## Deployment

Pushes to `main` build and deploy automatically to GitHub Pages via `.github/workflows/deploy.yml` (with **Settings → Pages → Source** set to **GitHub Actions**). `vite.config.ts` selects `/` for `<user>.github.io` repositories and `/<repo>/` for project repositories.
