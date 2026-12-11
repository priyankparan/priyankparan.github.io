# Markdown Content & Maintenance Guide

Every section of this portfolio reads directly from plain Markdown files under `src/content/` and static assets under `public/`. You do not need to edit any TypeScript or React code to update your site—edit or add a `.md` file, commit to `main`, and GitHub Actions rebuilds and deploys automatically.

---

## Quick Reference

| What you want to update | File or folder to edit | Notes |
| :--- | :--- | :--- |
| Bio, CGPA, SGPA, coursework, schooling, resume/photo paths | `src/content/profile.md` | Single Markdown file |
| Competitions & internships | `src/content/experience/*.md` | One file per entry (`draft: true` hides it) |
| Certificates & lab reports | `src/content/certificates/*.md` + `public/certificates/` | Supports `.pdf`, `.png`, `.jpg`, `.webp` |
| Projects & case studies | `src/content/projects/*.md` | Filename becomes `#/projects/<slug>` |
| Blog posts | `src/content/blog/*.md` | Filename becomes `#/blog/<slug>` |
| Engineering log (`#/now`) | `src/content/now.md` | Prepend dated `##` sections at the top |
| Skills & tools | `src/content/skills.md` | `## Category`, `> summary`, `- item` |
| Social / profile links | `src/content/social.md` | Leave `url:` blank to hide a link |
| Resume PDF | `public/documents/Priyank - Resume.pdf` | Keep the exact filename (or update `profile.md`) |
| Portrait photo | `public/images/profile/profile.jpg` | Recommended size ~`800×800` |
| Public GitHub repositories | GitHub.com repo visibility | Updates live automatically with no redeploy |

---

## 1. Profile, Education & Settings (`src/content/profile.md`)

Edit the frontmatter values between `---` for structured details (like grades, coursework, and file paths), and edit the sections below `---` for your bio and schooling:

```markdown
---
name: "Priyank Paran Kalita"
shortName: "Priyank Paran Kalita"
headline: "Electronics & Communication Engineering Student"
location: "Guwahati, Assam"
email: "priyankparan.kalita@gmail.com"
isPlaceholderEmail: "false"
githubUsername: "priyankparan"
pinnedRepositories:
  - Website
profileImagePath: "/images/profile/profile.jpg"
resumePath: "/documents/Priyank%20-%20Resume.pdf"
resumeFileName: "Priyank_Paran_Kalita_Resume.pdf"
degree: "Bachelor of Technology (B.Tech)"
field: "Electronics and Communication Engineering (ECE)"
institution: "Gauhati University Institute of Science and Technology (GUIST), Gauhati University"
shortInstitution: "GUIST, Gauhati University"
educationLocation: "Guwahati, India"
timeline: "2025 – 2029"
status: "2nd Year · 3rd Semester"
cgpa: "7.65"
sgpaBreakdown: "Semester I SGPA: 7.11 · Semester II SGPA: 8.09"
educationNotes: "Short summary of your degree focus."
coursework:
  - "ECE111: Basic Electrical & Electronics Engineering"
interests:
  - "Semiconductors"
  - "VLSI Design"
currentLearning:
  - "RTL modeling and testbench verification in Verilog, SystemVerilog, and VHDL"
---

## Introduction

Short intro shown in the Home hero and About page.

## About Summary

Longer engineering summary shown on the About page.

## Prior Schooling

- Class XII | 2024 | Kaziranga English Academy, Guwahati | CBSE | 81%
- Class X | 2022 | Brahmaputra Valley English Academy, Guwahati | CBSE | 92%
```

- **Important:** Keep each `Prior Schooling` bullet in the exact `Level | Year | School | Board | Result` format separated by `|`.

---

## 2. Competitions & Internships (`src/content/experience/*.md`)

Create a new `.md` file inside `src/content/experience/` (or copy `experience-template.md`). Entries appear on **Home**, **About**, and **Experience** sorted by `order` ascending:

```markdown
---
title: "In-House Summer Internship Program"
organization: "Dept. of ECE, Gauhati University"
period: "July 2026"
type: "Internship"
status: "Completed"
order: 2
summary: "One-paragraph summary shown on Experience and Home."
projectSlug: ""
tools:
  - LabVIEW
  - MATLAB
highlights:
  - "First key focus or lab outcome."
  - "Second key detail."
draft: false
---
```

- `type`: Use `"Competition"` or `"Internship"` so the Experience filter tabs match properly.
- `status`: `"Ongoing"` or `"Completed"`.
- `projectSlug`: Optional slug of a file in `src/content/projects/` (without `.md`) to show a `"View project details"` link.
- `draft`: Set `true` to hide while editing; set `false` to publish.

---

## 3. Certificates & Lab Showcase (`src/content/certificates/*.md`)

1. Drop your certificate or lab PDF/image into `public/certificates/` (e.g., `public/certificates/eyrc-stage1.pdf`).
2. Create a matching `.md` file in `src/content/certificates/` (start from `certificate-template.md`):

```markdown
---
title: "eYRC 2026–27 Stage 1 Qualifier"
issuer: "e-Yantra, IIT Bombay"
date: "2026-12-08"
category: "Certificate"
credentialId: ""
filePath: "/certificates/eyrc-stage1.pdf"
verifyUrl: ""
skills:
  - Python
  - OpenCV
  - CoppeliaSim
summary: "Qualified past Stage 1 simulation evaluation in the Niti Vahan theme (Team 2383)."
draft: false
---
```

- `category`: `"Certificate"`, `"Lab Report"`, or `"Coursework"`.
- `filePath`: Path starting with `/certificates/...` (supports `.pdf`, `.png`, `.jpg`, `.webp` for the in-page **Preview** modal and **Download** button).
- `verifyUrl`: Optional external verification link.

---

## 4. Projects (`src/content/projects/*.md`)

Create a `.md` file in `src/content/projects/` (or copy `draft-project-template.md`). The filename (without `.md`) becomes the URL (`#/projects/<slug>`):

```markdown
---
title: "Parameterized UART Controller in Verilog"
category: "Digital Design & RTL"
shortDescription: "One-line summary displayed on project cards."
status: "completed"
statusNote: "Simulated and verified with Icarus Verilog and GTKWave."
date: "2026-12-12"
order: 3
featured: true
draft: false
imagePath: "/images/projects/uart-verilog/cover.webp"
imageAlt: "GTKWave simulation waveform for UART TX/RX"
githubUrl: "https://github.com/priyankparan/your-repo"
demoUrl: ""
technologies:
  - Verilog
  - Icarus Verilog
  - GTKWave
highlights:
  - "Configurable baud divisor and self-checking testbench."
---

## Overview

Write your full project case study here in Markdown.

## Architecture

Add tables, images (`![Caption](/images/projects/uart-verilog/diagram.png)`), or fenced code blocks. Headings (`##` and `###`) populate the sidebar **Sections** outline automatically.
```

- `status`: `"in-progress"`, `"completed"`, or `"planned"`.
- `featured`: `true` shows the project on the Home page under **Featured Work & Learning**.
- `imagePath`: Place real screenshots under `public/images/projects/<slug>/`. If an image isn't uploaded yet, a clean SVG schematic fallback renders automatically.

---

## 5. Blog Posts (`src/content/blog/*.md`)

Create a `.md` file in `src/content/blog/` (or copy `draft-template-example.md`). The filename becomes `#/blog/<slug>`:

```markdown
---
title: "Static Timing Analysis Basics"
date: "2026-12-15"
description: "Short summary shown on blog cards and search results."
tags:
  - VLSI
  - Timing Analysis
draft: false
---

Write your post here.

## Setup and Hold Time

- Supports **bold**, *italic*, `inline code`, links, blockquotes, tables, and images.
- Fenced code blocks (` ```verilog `, ` ```python `, ` ```bash `) automatically include a **Copy** button.
- Articles with two or more `##`/`###` headings get an **On this page** Table of Contents automatically.
```

- **Search & Filters:** All published (`draft: false`) posts are indexed automatically by title, description, tags, and full body text for real-time multi-word search (`/` to focus, `Escape` to clear) and topic filtering.

---

## 6. Engineering Log (`src/content/now.md`)

Edit `src/content/now.md` directly and update `updatedAt` whenever you add a new dated entry at the top:

```markdown
---
title: "Now & Engineering Log"
subtitle: "A running log of what I am actively building, simulating, and studying right now."
updatedAt: "2026-12-15"
location: "Guwahati, Assam"
---

## December 2026 — Stage 2 & RTL Practice

- **e-Yantra:** Update from Stage 2 work.
- **VLSI Practice:** Latest module verified in GTKWave.
```

Each `##` heading automatically populates the **Timeline** jump menu on `#/now`.

---

## 7. Skills & Social Links (`src/content/skills.md`, `src/content/social.md`)

### `src/content/skills.md`

```markdown
## Category Title
> Optional one-line category description.
- Skill 1
- Skill 2
```

### `src/content/social.md`

```markdown
## GitHub
- id: github
- handle: @priyankparan
- url: https://github.com/priyankparan
- description: Public repositories, simulation code, and learning notes.
```

Leave `url:` empty to hide a link without deleting its entry.

---

## 8. Publishing Changes

You can edit any of these Markdown files either locally or directly in GitHub's web editor:

1. Locally (optional check before pushing):
   ```bash
   npm run lint && npm run build
   ```
2. Commit and push to `main`.
3. GitHub Actions (`.github/workflows/deploy.yml`) builds `dist/` and deploys automatically to GitHub Pages.
