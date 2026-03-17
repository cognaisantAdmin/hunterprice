# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Hunter Price company intranet portal — a static single-page site served as a single `index.html` file. No build tools, no package manager, no framework.

## Architecture

- **Single file**: All HTML, CSS, and JavaScript live in `index.html`
- **CSS**: Inline `<style>` block using CSS custom properties (`:root` variables) for the color palette
- **JS**: Inline `<script>` at the bottom — currently just a live clock and auto-updating year
- **Assets**: Images (logo, background) are loaded from `https://web.hunterprice.co.uk/intranet/images/`
- **Fonts**: Google Fonts — Cormorant Garamond, Outfit (body), Quicksand (nav), Nunito (headings)

## Development

Open `index.html` directly in a browser or serve with any static file server. No build step required.

## Design System

Color palette defined as CSS custom properties:
- `--gold` / `--gold-light` / `--gold-pale` — accent/brand gold
- `--dark` / `--dark-panel` — backgrounds
- `--white` / `--white-dim` / `--white-faint` — text/borders

The UI uses glassmorphism (backdrop-filter blur + semi-transparent backgrounds), pill-shaped nav, and card-based layout with hover animations.

## Navigation Structure

Header nav has placeholder links: Home, News, HR, Resources, IT Support. The main content area has six quick-access cards (Company News, HR Portal, IT Support, Document Library, Events & Calendar, Quick Links) — all currently linking to `#`.

## Responsive Breakpoints

- `<= 860px`: Nav hidden, cards go to 2-column grid
- `<= 540px`: Cards go to single column, clock/date hidden
