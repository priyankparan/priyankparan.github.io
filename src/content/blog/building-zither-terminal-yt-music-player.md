---
title: "Building Zither: A Lightweight Terminal YouTube Music Player in Rust"
date: "2026-12-17"
description: "How I replaced a ~870 MiB WebKit music app with a ~72 MiB Rust + mpv terminal player, solved YouTube 403s, and wired MPRIS2 Last.fm scrobbling."
tags:
  - Rust
  - Linux
  - Arch
  - Audio
  - TUI
draft: false
---

On a minimal Arch Linux + Hyprland workstation, a music player should stay out of the way. After checking process memory with `ps`, I noticed my WebKit-based YouTube Music client (`limusic-app` and its `WebKitWebProcess` children) was sitting at roughly **870+ MiB** of RSS just to stream audio.

I wanted something fast, keyboard-first, ad-free, and light on memory, with native MPRIS2 metadata for Last.fm scrobbling and my Wayland bar.

## Testing existing terminal players (and hitting YouTube walls)

Before writing anything from scratch, I tested the existing Rust and terminal options:

1. **Termusic (`v0.13.2`):** Clean split server/TUI design and a pure-Rust audio backend, but its built-in keyword search queried seven hardcoded public Invidious instances that were rate-limited or offline.
2. **YTerMusic:** Very light (~20 MiB RAM) and integrated with YouTube Music playlists, but its embedded extractor requested `c=ANDROID` streams that YouTube's `googlevideo.com` CDN rejected with `403 Forbidden` on most tracks.
3. **yt-x (`fzf` + `mpv`):** Confirmed that pairing `yt-dlp` directly with `mpv` avoided the `403` and Invidious failures completely, though I wanted a persistent queue, live progress bar, and proper TUI layout rather than a shell-script wrapper.

The takeaway was clear: **use YouTube Music's `WEB_REMIX` InnerTube API for music-specific search, `yt-dlp` for stream extraction, and `mpv` over JSON IPC for playback.**

## From a Python prototype to Rust (`ratatui` + `tokio`)

I first validated the layout and `mpv` Unix socket IPC in a small Python `curses` prototype, then rewrote the entire application in Rust as **[Zither](https://github.com/priyankparan/Zither)** using `ratatui`, `crossterm`, `tokio`, `reqwest`, and `zbus`.

Measured via `ps` RSS at idle, the compiled release build uses:

- **`zither`:** `9.7 MiB`
- **`mpv` (headless audio daemon):** `62.9 MiB`
- **Combined total:** `~72.6 MiB` (over 12x lighter than the WebKit client)

## Solving stream `403`s and track-switch latency

Passing a raw `yt-dlp -g` URL to `mpv --load-scripts=no` failed on streams that bind `googlevideo.com` URLs to `yt-dlp`'s `User-Agent` and HTTP headers.

To fix this cleanly:

1. Zither resolves tracks with `yt-dlp -f bestaudio/best --dump-single-json --no-playlist`, extracting both the direct `url` and `http_headers`.
2. Before sending `loadfile`, Zither sets `user-agent` and `http-header-fields` on `mpv` over its Unix IPC socket.
3. While a track plays, `App` emits `Effect::PrefetchTrack` to resolve the next queued track in the background, and automatically invalidates and retries stale cached URLs once if playback fails.

## YouTube Music search, OAuth sync, and Last.fm scrobbling

- **Music-only search:** Zither queries YouTube Music's `WEB_REMIX` InnerTube `/youtubei/v1/search` endpoint (`EgWKAQIIAWoMEA4QChADEAQQCRAF` Songs filter) even without authentication, so searches return music tracks instead of general YouTube videos.
- **Google OAuth sync:** Press `O` (or run `zither auth`) to connect a Google Cloud OAuth Client ID (supporting both TV/Limited Input Device Code and Desktop Loopback `127.0.0.1` callbacks). Credentials and synced data stay strictly local in `$XDG_DATA_HOME/zither/` with `0600` permissions.
- **MPRIS2 & Pano Scrobbler:** Zither runs a pure-Rust D-Bus service (`org.mpris.MediaPlayer2.zither`) via `zbus` exposing `xesam:title`, `xesam:artist`, `mpris:artUrl`, and `Seek`. Because Pano Scrobbler had `youtube.com` blocked globally to ignore browser tabs, omitting `xesam:url` from Zither's MPRIS metadata allowed Zither tracks to scrobble cleanly while keeping browser YouTube videos blocked.

## Quality-of-life additions

- **Endless Auto-Radio (`A`):** Fetches YouTube's `RD<track_id>` mix when the queue finishes.
- **Live Synced Lyrics (`L`):** Fetches `.lrc` / plain lyrics from `lrclib.net` and highlights lines against `mpv`'s `time-pos`.
- **Loudness Normalization (`N`):** Toggles `mpv`'s `dynaudnorm=f=150:g=15` filter and persists preferences in `settings.json`.
- **Full Mouse & Filter Support:** Scroll-wheel navigation, click-to-play, click-to-seek on the progress bar, and `Ctrl+F` local jump filtering.
- **One-command install & uninstall:** `./install.sh` installs `~/.local/bin/zither` and `zither.desktop`; `./uninstall.sh` (or `--purge`) removes it cleanly.
