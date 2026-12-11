---
title: "Niti Vahan — eYRC 2026–27"
category: "Robotics · Team 2383"
shortDescription: "Autonomous vehicle navigation stack for eYRC 2026–27—cleared Stage 1 CoppeliaSim simulation (OpenCV Bird’s-Eye View lane perception, HSV detection, Ackermann kinematics, Stanley control) and now working on Stage 2."
status: "in-progress"
statusNote: "Passed Stage 1 simulation evaluation for eYRC 2026–27 (Team 2383); currently working on Stage 2."
date: "2026-12-08"
order: 1
featured: true
draft: false
imagePath: "/images/projects/niti-vahan/cover.webp"
imageAlt: "Niti Vahan Ackermann steering and lane tracking simulation schematic"
githubUrl: "https://github.com/priyankparan"
technologies:
  - Python
  - OpenCV
  - CoppeliaSim
  - Ackermann Kinematics
  - Stanley Lateral Control
highlights:
  - "Passed Stage 1 simulation evaluation and advanced to Stage 2 (Team 2383)."
  - "Bird’s-Eye View perspective transformation and lane perception pipeline in Python + OpenCV."
  - "HSV color-space filtering for traffic sign and obstacle detection inside CoppeliaSim."
  - "Ackermann steering kinematics paired with Stanley-controller lateral cross-track error correction."
milestones:
  - "completed | Stage 1 — CoppeliaSim Simulation Evaluation | Implemented Bird’s-Eye View lane perception, HSV traffic sign and obstacle detection, Ackermann kinematics, and Stanley lateral control, and passed Stage 1 with Team 2383. | 2026-12-08"
  - "in-progress | Stage 2 — Active Development | Building on the Stage 1 perception and control pipeline for Stage 2 of eYRC 2026–27. | 2026-12-08"
---

## Overview

Built for the **e-Yantra Robotics Competition (eYRC 2026–27)** Niti Vahan theme as part of **Team 2383**. After passing the **Stage 1** simulation round in **CoppeliaSim**—implementing Python and OpenCV perspective-warped lane tracking, HSV traffic sign and obstacle detection, Ackermann steering kinematics, and Stanley lateral control—our team is now working on **Stage 2**.

## Stage 1 Simulation Pipeline

| Stage | Module | Role |
| :--- | :--- | :--- |
| Perception | OpenCV IPM | Warps camera frames into a Bird’s-Eye View for lane tracking |
| Sign & Obstacle Detection | HSV Thresholding | Isolates color markers and scene obstacles under simulated lighting |
| Lateral Control | Stanley Controller | Combines heading error and cross-track error for steering correction |
| Motion Model | Ackermann Kinematics | Maps linear velocity and steering angle to left/right wheel commands |

## Current Focus

- **Stage 1:** Completed and passed evaluation with Team 2383.
- **Stage 2:** Currently active; building on the Stage 1 perception and control pipeline.
