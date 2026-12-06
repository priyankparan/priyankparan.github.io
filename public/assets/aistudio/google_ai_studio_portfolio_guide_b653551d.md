# Complete Guide: Building, Managing, Securing, and Deploying Your Portfolio with Google AI Studio

**Project:** Personal engineering portfolio  
**Owner:** Priyank Paran Kalita  
**Primary tool:** Google AI Studio — Build mode  
**Source control:** GitHub  
**Recommended hosting:** GitHub Pages  
**Target cost:** ₹0 for the initial static website, assuming a free GitHub account, a public repository, and no paid services or custom domain.

> **Assumption:** “Google Studio” means **Google AI Studio**, specifically its **Build** mode. This guide is written for that workflow. If you meant Android Studio or Looker Studio, the instructions would be different.

---

## 1. What we are building

A clean, light-themed, responsive personal portfolio that presents your work as an Electronics and Communication Engineering student.

The site should include:

- Home page with a short introduction.
- About page with education, interests, skills, and current learning.
- Projects page with individual project detail pages.
- Blog with Markdown-based posts.
- Contact page with links to your public profiles.
- GitHub integration that displays public repositories or selected GitHub information.
- Resume download.
- Mobile-friendly navigation and accessible design.
- A simple process for adding projects and blog posts without redesigning the website.

### Suggested public profile

Use accurate, current information. Do not let the AI invent achievements, project completion, grades, certificates, or experience.

Possible introduction:

> I’m Priyank Paran Kalita, an Electronics and Communication Engineering student at Gauhati University. I’m interested in semiconductors, VLSI, computer architecture, embedded systems, electronics, and Linux.

Only publish details you are comfortable making public.

### Project entries to start with

Use these as draft entries, and update their status honestly:

1. **Niti Vahan — e-Yantra simulation**
   - Describe the actual simulation work you have completed.
   - Possible topics include lane perception, Ackermann steering kinematics, and Stanley-controller-based lateral control, but only include the parts you have genuinely implemented.
   - Mark it as “In progress” or “Simulation” as appropriate.

2. **VLSI Learning**
   - A learning repository for digital design, Verilog/SystemVerilog, RTL, simulation, verification, synthesis, timing analysis, and FPGA topics.
   - Clearly label it as a learning repository, not a finished chip-design project.

3. **PocketNet**
   - Add it only when there is real implementation progress.
   - Until then, either omit it or label it clearly as “Planned”. Do not present planned features as completed work.

Keep the source code for substantial projects in their own GitHub repositories. The portfolio should link to those repositories rather than copying all their source code into the website repository.

---

## 2. Recommended technical approach

Google AI Studio Build mode generates web applications with React as its default frontend. For this portfolio, ask it to create a **static, frontend-only React + TypeScript + Vite website**.

| Part | Choice | Reason |
|---|---|---|
| AI-assisted building | Google AI Studio Build mode | Generate and refine the site using natural-language instructions |
| Frontend | React | The default web-app framework in AI Studio |
| Language | TypeScript | Helps catch mistakes and keeps data organised |
| Build tool | Vite | Produces a static production build |
| Styling | CSS | Straightforward control over the light theme |
| Content | TypeScript data + Markdown files | Easy project and blog updates |
| Source control | GitHub | History, backup, access control, and collaboration controls |
| Hosting | GitHub Pages | Free static hosting for a public repository on GitHub Free |

### Important: avoid unnecessary backend services

This is a portfolio, not a SaaS application. It does not need:

- A database.
- User accounts or visitor login.
- Firebase Authentication.
- Firestore.
- A Gemini API key.
- A server-side API.
- A paid hosting plan.

A public portfolio can be generated as static files and hosted on GitHub Pages. Do not ask AI Studio to add Gemini-powered features, server routes, authentication, or a database unless you later identify a real need for them.

**Why not deploy directly to Cloud Run?** Google AI Studio can deploy applications to Cloud Run, but Cloud Run is a separate Google Cloud service and may incur charges depending on usage and configuration. For this static portfolio, GitHub Pages is the simpler no-cost target. Check the current hosting terms before deployment.

---

## 3. The final repository structure

Use one repository for the portfolio website. Keep unrelated project repositories separate.

```text
priyank-portfolio/
│
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── images/
│   │   ├── profile/
│   │   │   └── profile.webp
│   │   ├── projects/
│   │   │   ├── niti-vahan/
│   │   │   ├── vlsi/
│   │   │   └── pocketnet/
│   │   └── blog/
│   └── documents/
│       └── resume.pdf
│
├── src/
│   ├── assets/
│   │   └── images/
│   │
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── BlogCard.tsx
│   │   ├── SocialLinks.tsx
│   │   ├── GitHubRepositories.tsx
│   │   └── SEO.tsx
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectDetails.tsx
│   │   ├── Blog.tsx
│   │   ├── BlogPost.tsx
│   │   └── Contact.tsx
│   │
│   ├── content/
│   │   └── blog/
│   │       ├── getting-started-with-digital-design.md
│   │       └── my-linux-workflow.md
│   │
│   ├── data/
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   ├── social-links.ts
│   │   ├── navigation.ts
│   │   └── skills.ts
│   │
│   ├── styles/
│   │   ├── global.css
│   │   ├── variables.css
│   │   └── components.css
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── .github/
│   ├── workflows/
│   │   └── deploy.yml
│   └── dependabot.yml
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── README.md
└── LICENSE
```

AI Studio may choose slightly different filenames or add configuration files. That is fine. The important part is preserving the separation of responsibilities:

- `public/`: files copied directly into the built website.
- `src/components/`: reusable interface elements.
- `src/pages/`: page-level content and layouts.
- `src/content/blog/`: blog articles.
- `src/data/`: profile, project, skill, and social-link information.
- `src/styles/`: global design and component styles.
- `.github/workflows/`: automatic deployment configuration.

Do not create empty folders just to match the diagram. Ask AI Studio to create them when they are needed.

---

## 4. Before opening Google AI Studio

### 4.1 Prepare your accounts

You need:

- A Google account for Google AI Studio.
- A GitHub account.
- Access to the email address associated with your GitHub account.

Useful official pages:

- Google AI Studio: <https://aistudio.google.com/>
- Google AI Studio Build documentation: <https://ai.google.dev/gemini-api/docs/aistudio-build-mode>
- GitHub: <https://github.com/>
- GitHub Pages documentation: <https://docs.github.com/en/pages>

### 4.2 Secure GitHub first

Before connecting AI Studio to GitHub:

1. Enable two-factor authentication on GitHub.
2. Prefer a passkey or security key where available; keep a secure backup method.
3. Save GitHub recovery codes somewhere private and offline.
4. Use a unique password.
5. Review active sessions and authorised applications occasionally.
6. Never paste a password, personal access token, private SSH key, or recovery code into an AI Studio prompt.

The portfolio repository will be public if you use GitHub Pages on GitHub Free. Public means people can view and fork the source code. It does **not** mean they can push changes to your original repository.

---

## 5. Start the project in Google AI Studio

1. Open <https://aistudio.google.com/>.
2. Open **Build** mode.
3. Choose to create a web application.
4. Paste the master prompt below.
5. Let AI Studio generate the first version.
6. Inspect the preview and the generated source code before asking for more features.

### Master prompt — paste this into AI Studio

```text
Build a complete, polished, responsive personal engineering portfolio website.

PROJECT PURPOSE
This is a personal portfolio for an Electronics and Communication Engineering student. It should present education, technical interests, projects, learning progress, blog articles, and public GitHub work.

TECHNICAL REQUIREMENTS
- Use React, TypeScript, and Vite.
- Build a static frontend-only website.
- It must be deployable as static files to GitHub Pages.
- Do not add a backend, database, login system, Firebase, server routes, or Gemini API integration.
- Do not require API keys or environment secrets.
- Use clean, maintainable, typed components.
- Keep project information and profile information in separate data files.
- Keep blog content separate from page components.
- Use CSS and CSS variables for a consistent design system.
- Do not use paid services or paid APIs.
- Avoid unnecessary dependencies.
- Ensure the production build works with npm run build.

DESIGN
- Light theme only.
- Minimal, modern, technical, editorial appearance.
- White or warm off-white background.
- Dark readable text and restrained accent colour.
- Generous whitespace and clear typography.
- Subtle borders and restrained shadows.
- No excessive gradients, glassmorphism, animations, or oversized decorative elements.
- Fully responsive on mobile, tablet, and desktop.
- Accessible contrast, keyboard navigation, semantic HTML, and visible focus states.
- Respect reduced-motion preferences.

PAGES
1. Home:
   - Name and concise introduction.
   - Education and technical interests.
   - Featured projects.
   - Latest blog posts.
   - GitHub profile/repository section.
   - Links to About, Projects, Blog, and Contact.

2. About:
   - Education.
   - Technical interests.
   - Skills grouped by category.
   - Current learning areas.
   - Resume download link.

3. Projects:
   - Project cards with title, description, status, technologies, image, and GitHub link.
   - Individual project detail pages.
   - Clear distinction between completed, in-progress, and planned projects.

4. Blog:
   - Blog index.
   - Individual article pages.
   - Markdown-based articles with title, date, summary, tags, and readable formatting.
   - Easy process for adding a new Markdown article.

5. Contact:
   - Email link and public social/profile links.
   - Do not create a contact form that requires a backend.

GITHUB INTEGRATION
- Display public GitHub repositories using the public GitHub API.
- Use only public unauthenticated endpoints.
- Never ask for or store a GitHub personal access token.
- Handle loading, empty, rate-limit, and network-error states gracefully.
- Provide a normal link to the GitHub profile even if the API is unavailable.
- Make the GitHub username configurable in one data/configuration file.

CONTENT ACCURACY
Use placeholder values where personal details are missing. Do not invent awards, certificates, grades, internships, publications, completed projects, or work experience.

Initial project content should support:
- Niti Vahan, an e-Yantra simulation project.
- A VLSI learning repository.
- PocketNet only as a planned or in-progress project if no finished implementation details are supplied.

Do not claim that planned or unfinished work is complete.

MAINTAINABILITY
- Use a clear project structure.
- Put profile, social links, skills, and project entries in separate files under src/data/.
- Put blog articles under src/content/blog/.
- Make adding a project possible by adding one data entry.
- Make adding a blog post possible by adding one Markdown file.
- Add comments only where they help explain non-obvious logic.
- Include a useful README with local development and deployment instructions.

QUALITY CHECKS
- Check all routes and navigation links.
- Check image paths and missing-image fallbacks.
- Check mobile layout.
- Check keyboard navigation and accessibility.
- Check browser console errors.
- Ensure there are no broken placeholder links presented as real links.
- Ensure npm run build completes successfully.

First generate the complete initial application and explain its file structure. Do not add unrelated features.
```

### What to check after generation

Do not immediately ask it to add animations or extra features. First check:

- Does the home page render?
- Do the navigation links work?
- Are all requested pages present?
- Is the design actually light and readable?
- Is it responsive?
- Are projects clearly labelled as in progress or planned?
- Does the Code view show a sensible file structure?
- Is it still frontend-only, without unexpected backend or API-key requirements?

---

## 6. Build the website in stages

AI Studio works best when you make one coherent change at a time. Use the following prompts in order.

### Stage 1 — Establish the foundation

```text
Review the current project structure. Ensure this is a static React + TypeScript + Vite application suitable for GitHub Pages. Remove unnecessary backend, authentication, database, server, and Gemini API features if any were added. Do not redesign the site yet. Make sure the project has a working npm run build command. Show me the important files and explain their roles.
```

### Stage 2 — Build the design system

```text
Create a consistent light-theme design system for the portfolio. Define CSS variables for background, surface, text, muted text, borders, accent colour, spacing, typography, and border radius. Apply the design consistently to all pages. Keep it minimal, readable, responsive, and accessible. Avoid excessive gradients, animations, and visual effects.
```

### Stage 3 — Complete the homepage

```text
Polish the homepage. It should have a concise introduction, education, technical interests, selected projects, latest blog posts, GitHub section, and clear navigation. Do not invent personal achievements or experience. Use placeholders where information is missing. Make the page look complete on desktop and mobile.
```

### Stage 4 — Create the project system

```text
Implement a maintainable project content system.

Store project information in src/data/projects.ts using a TypeScript type. Each project should support:
- title
- slug
- short description
- detailed description
- status: completed, in-progress, or planned
- technologies
- image path
- GitHub URL
- optional demo URL
- featured flag

Create reusable project cards and individual project detail pages. Make adding a project possible by adding a data entry, without editing the page layout. Do not invent project details.
```

### Stage 5 — Create the blog system

```text
Implement a Markdown-based blog.

Store articles under src/content/blog/. Each article should support frontmatter fields:
- title
- date
- description
- tags
- draft

Create a blog index and individual article pages. Draft articles must not appear publicly. Render Markdown safely and style headings, lists, code blocks, links, and images. Explain exactly how I add a new article and how I mark it as a draft.
```

### Stage 6 — Add GitHub integration

```text
Implement a public GitHub repository display.

Use the unauthenticated public GitHub REST API only. Put the GitHub username in one configuration file. Display repository name, description, primary language when available, stars, and repository link. Sort repositories sensibly and allow a small number of featured repositories to be pinned manually.

Handle loading, rate limits, empty results, and network failures. Always provide a direct GitHub profile link as a fallback. Do not use a personal access token or expose any secret. Do not add a backend.
```

### Stage 7 — Add personal information

```text
Move all personal information into clearly named data files:
- src/data/profile.ts
- src/data/social-links.ts
- src/data/skills.ts
- src/data/navigation.ts

Use placeholder values for information I have not provided. Do not invent contact information, grades, awards, certificates, or experience. Explain which fields I should edit to personalise the website.
```

### Stage 8 — Add resume and images

```text
Set up the public assets directory.

Use public/documents/resume.pdf for the resume download. Use public/images/profile/ for the profile image and public/images/projects/ for project images. Use meaningful alt text. Add graceful fallbacks when an image is missing. Do not generate fake screenshots of projects or use unrelated stock images as if they were my work.
```

### Stage 9 — Final responsive and accessibility pass

```text
Audit the entire website on mobile, tablet, and desktop sizes. Fix layout overflow, navigation issues, unreadable text, missing focus indicators, poor contrast, broken links, and image problems. Ensure semantic HTML, keyboard accessibility, and reduced-motion support. Do not add new features. Report the files changed and remaining issues.
```

### Stage 10 — Production build audit

```text
Perform a production-readiness audit.

1. Run or verify npm run build.
2. Fix all TypeScript errors and build errors.
3. Check every page route and internal link.
4. Check image and resume paths.
5. Check browser console errors.
6. Check that no secret, API key, token, or private information is present in source files.
7. Check that the app does not depend on a backend.
8. Check that the output can be hosted on GitHub Pages.
9. Summarise the exact build and deployment requirements.

Do not claim a check passed unless it was actually run and verified.
```

---

## 7. How you will update the website later

The goal is to make routine updates simple. Most changes should only involve editing content files.

### Update your introduction

Edit:

```text
src/data/profile.ts
```

Keep your name, education, introduction, and current interests there.

### Add a project

Edit:

```text
src/data/projects.ts
```

Add a new project entry using the existing TypeScript structure. Add its images under:

```text
public/images/projects/your-project-name/
```

Only add real repository URLs and real progress information.

### Add a blog post

Create a Markdown file:

```text
src/content/blog/my-new-article.md
```

Example:

```markdown
---
title: "My First Digital Design Notes"
date: "2026-12-30"
description: "Notes on the fundamentals of digital design."
tags:
  - Digital Electronics
  - VLSI
draft: true
---

# My First Digital Design Notes

Write your article here.

## A section

Add explanations, code snippets, diagrams, and references.
```

Set `draft: true` while writing. Change it to `false` when it is ready to publish.

Follow the exact frontmatter format generated by AI Studio. If it uses a different date format or content loader, follow the implementation already in the repository.

### Update your resume

Replace:

```text
public/documents/resume.pdf
```

with your latest resume, keeping the same filename. This avoids having to change the download link.

### Update social links

Edit:

```text
src/data/social-links.ts
```

Do not put private accounts or personal details online unless you intend to publish them.

---

## 8. Connect Google AI Studio to GitHub

GitHub should be the durable source-control backup for the website. Do this once the initial site has been generated and reviewed.

### 8.1 Create the repository

On GitHub:

1. Create a new repository.
2. Name it exactly:

```text
YOUR-GITHUB-USERNAME.github.io
```

3. Set it to **Public** if you intend to use GitHub Pages on GitHub Free.
4. Do not upload passwords, API keys, private documents, or personal files.
5. Keep the repository dedicated to the portfolio website.

The resulting site address will normally be:

```text
https://YOUR-GITHUB-USERNAME.github.io/
```

Replace the username with your actual GitHub username.

### 8.2 Link it from AI Studio

The current AI Studio Build workflow supports GitHub integration:

1. Open your app in Build mode.
2. Open the app's Settings.
3. Find the GitHub section.
4. Connect your GitHub account.
5. Grant access only to the portfolio repository if the permission screen allows repository selection.
6. Link the app to the repository you created.
7. Review the repository and branch before pushing.

AI Studio supports GitHub import and two-way sync. The exact controls can change, so follow the current interface and official documentation.

**Important:** AI Studio's GitHub workflow may work against the repository's default branch. If you want a strict pull-request-only workflow, use the ZIP/local Git workflow described in Section 11 rather than assuming AI Studio sync can push to a feature branch.

### 8.3 First backup

After the first successful sync:

- Open the GitHub repository in your browser.
- Confirm that the source files are present.
- Check that `package.json`, `src/`, `public/`, and configuration files exist.
- Check that no `.env` file or secret has been committed.
- Confirm that the repository is owned by your account.

Do not treat the AI Studio workspace as your only copy.

---

## 9. Deploy free using GitHub Pages

GitHub Pages serves static website files. A Vite project normally builds into a `dist/` directory.

### 9.1 Set the Vite base path

If your repository is named `YOUR-GITHUB-USERNAME.github.io`, the site is hosted at the root of the domain, so the Vite base can normally be `/`.

Ask AI Studio:

```text
Prepare this Vite project for GitHub Pages using the repository name YOUR-GITHUB-USERNAME.github.io. Configure the correct base path for a user-site repository. Do not add a backend. Verify that all asset paths work after deployment.
```

If you later use a repository with a different name, such as `portfolio`, the base path will normally need to be `/portfolio/`. Do not use that subpath for the special `username.github.io` repository.

### 9.2 Add the deployment workflow

Create:

```text
.github/workflows/deploy.yml
```

Use this workflow as a starting point:

```yaml
name: Deploy portfolio to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read

concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    permissions:
      contents: read

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Upload Pages artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write

    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}

    steps:
      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v4
```

This is an illustrative starting workflow. Before relying on it, verify the current official GitHub Actions versions and security guidance. For stronger supply-chain security, pin third-party actions to verified full commit SHAs rather than mutable version tags. Keep workflow permissions as narrow as possible.

### 9.3 Enable GitHub Pages

In your GitHub repository:

1. Open **Settings**.
2. Open **Pages**.
3. Under Build and deployment, select **GitHub Actions**.
4. Save the setting.
5. Open the **Actions** tab.
6. Watch the deployment workflow.
7. Wait for the workflow to finish successfully.
8. Open the published URL.

Every successful push to `main` will trigger a new build and deployment.

### 9.4 Verify the deployed website

Check:

- Homepage loads.
- All navigation links work.
- Images load.
- Resume download works.
- Project detail pages load.
- Blog pages load.
- Refreshing a nested route works as intended.
- GitHub repository links work.
- Mobile layout works.
- No API key or secret appears in browser source or network requests.

If a nested route returns a 404 after refresh, ask AI Studio to implement a GitHub Pages-compatible routing strategy. Do not assume every client-side router works automatically on static hosting.

---

## 10. Security: make sure only you can update the site

There are two separate ideas:

- **Public viewing:** anyone can visit the portfolio and read its public source code.
- **Write access:** only accounts you authorise can change the original GitHub repository.

A public repository does not give visitors permission to edit your original repository.

### 10.1 Repository access

In GitHub:

1. Open the portfolio repository.
2. Open **Settings → Collaborators** or the repository access page.
3. Confirm that you are the only person with write or admin access.
4. Do not add collaborators unless you intentionally want them to edit the site.
5. Review installed GitHub Apps and connected applications occasionally.
6. Remove access for apps you no longer use.

### 10.2 Protect the main branch

For additional protection, create a branch ruleset for `main`:

- Require pull requests before merging.
- Require 0 approvals if you are the only maintainer and GitHub allows that configuration.
- Block force pushes.
- Block branch deletion.
- Do not add bypass actors unless you have a clear reason.
- Do not require status checks that do not exist.

A pull-request workflow lets you inspect changes before they become the published site. However, AI Studio's direct GitHub sync may target the default branch. If branch protection prevents that sync, use the local Git workflow in Section 11.

Remember: as repository owner, you remain the ultimate administrator and can change repository settings. Branch protection is a safety barrier, not a way to make an owner powerless.

### 10.3 GitHub Actions permissions

- Keep the default workflow permissions read-only where possible.
- Give each workflow only the permissions it needs.
- Do not add personal access tokens for a static GitHub Pages deployment.
- Do not store passwords or private SSH keys in the repository.
- Review third-party actions before using them.
- Keep dependencies updated.
- Enable available Dependabot alerts and security updates.

### 10.4 Secrets

For this portfolio, there should be no secrets in the frontend.

Never commit:

```text
.env
.env.local
.env.production
*.pem
id_rsa
id_ed25519
credentials.json
```

A frontend variable is not a safe place for a secret. Anything embedded in the browser bundle can be inspected by visitors.

The public GitHub API does not require a token for basic public repository listings. Accept its unauthenticated rate limits rather than exposing a private token.

### 10.5 What security cannot guarantee

No website setup can guarantee that no vulnerability will ever exist. The practical goal is to reduce the attack surface:

- No visitor accounts.
- No database.
- No backend.
- No secrets in the frontend.
- Minimal dependencies.
- Restricted repository write access.
- Two-factor authentication.
- Reviewed changes before deployment where possible.

---

## 11. Optional: use your Arch Linux machine as a second development environment

You can use AI Studio for generation and your Arch machine for inspection, testing, and Git operations.

### 11.1 Install the tools

```bash
sudo pacman -Syu
sudo pacman -S git nodejs npm
```

Check versions:

```bash
git --version
node --version
npm --version
```

If your project requires a different Node.js version, use a compatible version supported by the dependencies and GitHub Actions workflow.

### 11.2 Clone your repository

```bash
mkdir -p ~/Projects
cd ~/Projects

git clone https://github.com/YOUR-GITHUB-USERNAME/YOUR-GITHUB-USERNAME.github.io.git priyank-portfolio

cd priyank-portfolio
```

### 11.3 Install and run

```bash
npm ci
npm run dev
```

Vite will print a local development address. Open it in your browser.

### 11.4 Build locally

```bash
npm run build
```

The generated static website should appear in:

```text
dist/
```

You can preview the production build with the project's preview script if one is configured:

```bash
npm run preview
```

### 11.5 Make a change using a branch

If you are using a pull-request workflow:

```bash
git switch main
git pull --ff-only
git switch -c update-portfolio
```

Edit the content or code, then:

```bash
npm run build
git status
git add .
git commit -m "Update portfolio content"
git push -u origin update-portfolio
```

Open GitHub in your browser, create a pull request, inspect the diff, and merge it when you are satisfied.

### 11.6 If you use AI Studio sync

If AI Studio syncs directly to `main`, do not simultaneously edit the same files locally. That can create conflicting changes. Before switching between AI Studio and local development:

1. Ensure the previous changes have synced.
2. Pull the latest repository version locally.
3. Make your local changes and push them.
4. Pull or sync the latest version back into AI Studio.
5. Review conflicts instead of blindly overwriting one side.

Keep an independent ZIP backup before major changes.

---

## 12. Your normal update routine

Once the site is working, updates should be routine.

### Add a project

1. Add the project information to `src/data/projects.ts`.
2. Add screenshots to `public/images/projects/`.
3. Add the correct GitHub URL.
4. Set the correct project status.
5. Preview the project page.
6. Build and deploy.

### Publish a blog post

1. Create a Markdown file in `src/content/blog/`.
2. Add the required frontmatter.
3. Write and proofread the post.
4. Preview it.
5. Change `draft` to `false`.
6. Build and deploy.

### Change the homepage

1. Edit the relevant data file or component.
2. Preview the result.
3. Check mobile layout.
4. Run the production build.
5. Push or sync the change.
6. Check the deployed page.

### Update the resume

1. Replace `public/documents/resume.pdf`.
2. Keep the same filename.
3. Preview the download link.
4. Commit and deploy.

---

## 13. Suggested GitHub repository settings checklist

Use this as your final security review.

- [ ] Repository name is `YOUR-GITHUB-USERNAME.github.io`.
- [ ] Repository is public only because GitHub Pages on GitHub Free requires a public repository.
- [ ] Two-factor authentication is enabled on GitHub.
- [ ] Recovery codes are stored privately.
- [ ] Only your account has write/admin access.
- [ ] No passwords, tokens, private keys, or `.env` files are committed.
- [ ] GitHub Actions default permissions are read-only where possible.
- [ ] Deployment workflow has only the permissions it needs.
- [ ] GitHub Pages source is set to GitHub Actions.
- [ ] Dependabot alerts/security updates are enabled where available.
- [ ] The website works without a backend or secret.
- [ ] A backup of the source exists outside the AI Studio workspace.

---

## 14. Recommended order of work

Do not attempt to build everything in one enormous prompt. Follow this order:

| Order | Task | Completion condition |
|---:|---|---|
| 1 | Generate the basic site | Preview renders and pages exist |
| 2 | Inspect the source structure | Components, content, data, and styles are separated |
| 3 | Finalise visual design | Light, responsive, readable layout |
| 4 | Add accurate profile information | No invented personal details |
| 5 | Build project pages | Project cards and detail pages work |
| 6 | Build Markdown blog | New posts can be added without redesigning pages |
| 7 | Add public GitHub integration | Repositories load with graceful fallback |
| 8 | Test and audit | No broken links or build errors |
| 9 | Connect GitHub | Source is backed up in your account |
| 10 | Configure GitHub Pages | Website is live |
| 11 | Review security | Access and workflow permissions are correct |

---

## 15. Troubleshooting prompts for AI Studio

### If the website looks inconsistent

```text
Audit the CSS design system and all page components. Identify inconsistent spacing, typography, colours, borders, and component styles. Fix them using the existing CSS variables. Do not redesign the site or add new dependencies.
```

### If a page is blank

```text
Diagnose the blank page. Inspect the route, component imports, runtime errors, and browser console. Identify the root cause, fix it, and explain which files changed. Do not hide the error with a placeholder page.
```

### If the GitHub API fails

```text
Inspect the public GitHub repository integration. Handle unauthenticated API rate limits, network errors, empty repository lists, and invalid usernames. Keep the direct GitHub profile link visible at all times. Do not add a token or backend.
```

### If GitHub Pages shows a blank page

```text
Audit the Vite base path, asset paths, router configuration, and GitHub Pages deployment output. This is a user-site repository named YOUR-GITHUB-USERNAME.github.io. Fix the configuration for deployment at the domain root and verify the production build.
```

### If the build fails

```text
Read the actual build error and identify its root cause. Fix the smallest relevant set of files. Run the production build again and report the actual result. Do not claim success without verifying it.
```

### If AI Studio changes too much

```text
Stop adding features. Compare the current project with the last working version. Identify unnecessary changes and restore the existing architecture and behaviour. Preserve all working content and routes. Explain the changes before making broad structural modifications.
```

---

## 16. Official references

Use official documentation when a button, permission, deployment option, or GitHub setting has changed.

- [Google AI Studio Build mode documentation](https://ai.google.dev/gemini-api/docs/aistudio-build-mode)
- [Google AI Studio](https://aistudio.google.com/)
- [GitHub Pages documentation](https://docs.github.com/en/pages)
- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [GitHub repository rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
- [Vite documentation](https://vite.dev/guide/)
- [React documentation](https://react.dev/learn)
- [TypeScript documentation](https://www.typescriptlang.org/docs/)

---

## Final recommendation

Use **Google AI Studio to generate and refine the website**, **GitHub as the permanent source-code home**, and **GitHub Pages for static hosting**.

Keep the portfolio itself simple. Put project descriptions and blog posts in easy-to-edit content files, keep each substantial engineering project in its own repository, and avoid adding a backend or API secrets to a site that does not need them.

The most important habit: **after every meaningful AI Studio change, review the diff, make sure it builds, and ensure the updated source is backed up on GitHub.**
