---
title: "My Linux Workflow for Engineering Study and Development"
date: "2026-11-29"
description: "Why I keep my workstation minimal on Arch Linux with clean Git branching, plain-text notes, and reproducible builds."
tags:
  - Linux
  - Tooling
  - Workflow
draft: false
---

Working across embedded C, Python simulations, and hardware study notes becomes much simpler when the operating system stays predictable and transparent. Running Arch Linux encourages understanding how packages, compilers, and version-control tools fit together instead of treating the environment as a black box.

## Keeping projects isolated and reproducible

A few habits save hours of debugging across projects:

- **One repository per project**: Keep simulation workspaces, VLSI study exercises, and this portfolio in separate Git repositories so dependencies never collide.
- **Plain-text documentation**: Markdown notes live comfortably alongside code, diff cleanly in `git log`, and remain readable offline.
- **Branch-based updates**: Testing larger edits on a dedicated branch before merging to `main` keeps deployed builds clean.

## Everyday terminal checks

Before committing changes to a static web or simulation repo, a short verification sequence catches most mistakes early:

```bash
git status
npm run lint
npm run build
```

Keeping the toolchain lean means less time maintaining configuration files and more time studying architecture, electronics, and control systems.
