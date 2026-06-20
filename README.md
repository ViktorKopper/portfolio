# Viktor Kopper Portfolio V3

Static bilingual portfolio website for Viktor Kopper, a Senior IT Infrastructure, Cybersecurity & DevOps Engineer based in Slovakia.



## Design Direction

This version uses a Linux terminal / retrofuturistic infrastructure console visual identity.

The design is inspired by:

- Linux terminal windows
- shell prompts and command output
- TUI-style dashboards
- server console panels
- sanitized infrastructure documentation
- retro CRT scanlines and subtle grid overlays

The goal is to look like a serious sysadmin / DevOps / SecOps workstation converted into a professional portfolio — not a fake hacker page.

### Theme variables

Most visual styling can be edited in `styles.css`.

Important variables:

```css
--bg
--bg-soft
--bg-card
--text
--muted
--accent
--accent-2
--warning
--line
--glow
--terminal-font
```

The project includes both:

- dark terminal theme
- light terminal-paper theme

Theme choice is stored in `localStorage`.

### Terminal UI notes

The redesign adds:

- command-style section headings
- terminal panel card borders
- shell-style buttons
- TUI-inspired architecture flows
- terminal code blocks
- subtle scanline overlay
- SSH-style contact panel
- print-safe resume output

No external frameworks, icon packs, CDN fonts, or animation libraries are used.

## Features

- Static HTML/CSS/vanilla JavaScript
- EN/SK language switcher with localStorage
- Dark/light theme toggle with localStorage
- Responsive technical dark theme
- Case study modals and standalone case study pages
- Architecture Lab, GitHub Lab Projects and Infrastructure Playbooks
- Engineering Notes with full article pages
- Resume page with print-friendly CSS
- Operational command examples with copy buttons
- SEO metadata, OpenGraph/Twitter tags and JSON-LD Person data
- robots.txt and sitemap.xml
- Sanitized public portfolio content

## Project structure

```text
index.html
resume.html
styles.css
script.js
README.md
robots.txt
sitemap.xml
assets/
case-studies/
notes/
```

## Run locally

```bash
python -m http.server 8080
```

Open:

```text
http://localhost:8080
```

## Edit contact links

Search and replace these placeholders in HTML files:

```text
viktorkopper111@gmail.com
https://www.linkedin.com/in/viktor-kopper-b9b013277/
https://github.com/ViktorKopper
assets/Viktor-Kopper-CV.pdf
```

Put the real CV PDF into `assets/` and update the filename if needed.

## Edit translations

Common UI translations are in `script.js` inside `translations`. Long-form article and case study content is embedded directly in the HTML using `data-lang-block` sections for EN/SK.

## Replace OpenGraph image

Create `assets/og-image.png` as a 1200x630 preview image. Suggested text:

```text
Viktor Kopper
Senior IT Infrastructure, Cybersecurity & DevOps Engineer
Linux · Windows · AD · Networking · SIEM · DevOps
```

Do not use real employer screenshots or confidential diagrams.

## Update domain

The project uses `https://example.com/` as a placeholder. Replace it in:

- `index.html` and other pages canonical / OG / JSON-LD URLs
- `sitemap.xml`
- `robots.txt`

Example domains:

- viktorkopper.dev
- viktorkopper.com
- kopper.dev

## Deploy to GitHub Pages

1. Create a GitHub repository.
2. Upload this project.
3. Go to Settings → Pages.
4. Choose deployment from branch.
5. Select `main` and `/root`.
6. Update domain placeholders after the live URL is known.

## Deploy to Cloudflare Pages

1. Push the project to GitHub.
2. In Cloudflare Pages, create a new project from the repository.
3. Build command: leave empty.
4. Output directory: `/` or project root.
5. Deploy.
6. Add custom domain if needed.

## Privacy and sanitization

All case studies, diagrams, snippets and examples are sanitized and generalized. The website must not include internal IP addresses, private domains, real hostnames, classified details, employer-confidential details, real firewall rules, real AD group names, real file paths or screenshots from employer systems.

## Future improvements

- Add real public GitHub lab repositories
- Replace placeholder OG image
- Add downloadable one-page PDF profile
- Add real custom domain
- Add more technical notes over time


## Layout Hotfix

This package includes a spacing hotfix for the terminal redesign:

- wider desktop navigation container
- no wrapping in nav items such as `~/case-studies`
- smaller and better-balanced hero headline
- earlier tablet breakpoint for the hero grid
- terminal card line wrapping instead of horizontal scroll
- improved spacing between cards and sections
