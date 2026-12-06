---
title: "Building the Niti Vahan Navigation Pipeline in CoppeliaSim"
date: "2026-12-06"
description: "Simulation notes from eYRC 2026–27 (Team 2383) covering Bird's-Eye View lane perception, HSV sign detection, Ackermann kinematics, and Stanley lateral control."
tags:
  - Robotics
  - OpenCV
  - CoppeliaSim
draft: false
---

As part of **Team 2383** in the **e-Yantra Robotics Competition (eYRC 2026–27)** under the **Niti Vahan** theme, I am working in the simulation stage to build an autonomous navigation pipeline inside **CoppeliaSim** using Python and OpenCV. Keeping perception and control modular in simulation makes it much easier to isolate camera geometry issues from steering dynamics before physical hardware is involved.

## Bird's-Eye View lane perception

Raw perspective camera frames compress parallel lane markings near the horizon, making lateral offset estimation sensitive to pitch and distance. Warping a defined trapezoidal region of interest into a **Bird's-Eye View (BEV)** via OpenCV homography projects the road plane onto a consistent top-down grid:

1. Select four road-plane calibration points ahead of the vehicle chassis.
2. Compute the perspective transformation matrix (`cv2.getPerspectiveTransform`) once for the mounted camera geometry.
3. Apply `cv2.warpPerspective` on incoming frames before thresholding lane pixels and fitting the reference centerline.

## HSV traffic sign and obstacle detection

In simulation lighting, RGB thresholds shift rapidly whenever shadows or specular reflections appear across colored signposts. Converting regions of interest into **HSV color space** separates hue from brightness and saturation, making sign and obstacle segmentation significantly steadier across track corners.

```python
import cv2
import numpy as np

def mask_hsv_target(bgr_frame: np.ndarray, lower: tuple[int, int, int], upper: tuple[int, int, int]) -> np.ndarray:
    hsv = cv2.cvtColor(bgr_frame, cv2.COLOR_BGR2HSV)
    raw_mask = cv2.inRange(hsv, np.array(lower), np.array(upper))
    kernel = np.ones((3, 3), dtype=np.uint8)
    return cv2.morphologyEx(raw_mask, cv2.MORPH_OPEN, kernel)
```

## Ackermann kinematics and Stanley lateral control

Unlike a differential-drive robot that pivots in place, an Ackermann-steered vehicle follows turning radius constraints governed by its wheelbase and front-wheel steering angle. To track the BEV lane centerline smoothly without steady-state cornering drift, the **Stanley controller** combines heading error with normalized cross-track error at the front axle:

```python
import math

def stanley_steering(heading_error: float, cross_track_error: float, speed: float, k_gain: float, max_steer: float) -> float:
    safe_speed = max(speed, 1e-3)
    cross_track_term = math.atan2(k_gain * cross_track_error, safe_speed)
    delta = heading_error + cross_track_term
    return max(-max_steer, min(max_steer, delta))
```

## Current simulation status

This stack is actively being tuned and verified inside **CoppeliaSim** for Team 2383 and has not yet been deployed onto physical hardware. Next steps focus on tightening recovery behavior through sharp turns and synchronizing sign-triggered state transitions cleanly with speed control.
