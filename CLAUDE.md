# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static single-page app — no build step, no bundler, no dependencies. Open `index.html` directly in a browser or serve with any static file server.

```bash
npx serve .        # quick local server
python3 -m http.server 8080
```

## Deployment

Hosted at `https://florian-lucas.fr/json-formatter/`. Asset paths are root-relative (`/json-formatter/…`). No `<base>` tag — assets resolve relative to the HTML file. Before deploying, add the absolute domain to `canonical`, `og:url`, `og:image`, and `twitter:image` meta tags.

## Architecture

Three files, no framework:

- **`script.js`** — all logic. `parse()` is triggered on every `input` event. `highlight()` recursively walks the parsed JS value and returns an HTML string with `<span class="json-*">` wrappers. `setWrap()` manages the wrap toggle state. The last successfully parsed value is stored in `lastParsed` for clipboard use.
- **`style.css`** — design tokens via CSS custom properties in `:root`. Dark theme. Responsive via a single `@media (max-width: 600px)` breakpoint. All text colors must pass WCAG AA (4.5:1) against their background.
- **`index.html`** — semantic markup (`<header>`, `<main>`, `<footer>`), full SEO/OG meta tags, no external requests. Input autofocuses on load.

## Language

All user-facing text (UI labels, placeholders, button text, copyright) is in English.

## Conventions

- Vanilla JS only — no libraries, no external fonts, no CDN calls.
- `JSON.parse()` for parsing; `JSON.stringify(data, null, 2)` for clipboard output (plain text, not HTML).
- XSS-safe: all user-supplied strings pass through `escape()` before being inserted as innerHTML.
- OG image source is `og-image.svg`; the deployed asset must be exported to `json-formatter-og-image.jpg` (1200×630).
- Copyright footer: © 2026 Florian LUCAS.
