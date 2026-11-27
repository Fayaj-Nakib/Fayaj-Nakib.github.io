# Fayaj Nakib — Portfolio

Personal portfolio website for **Md. Fayaj Nakib**, Software Engineer focused on backend development and DevOps, based in Dhaka, Bangladesh. Built with Next.js and deployed as a static site on GitHub Pages.

**Live:** [fayajnakib.com](https://fayajnakib.com)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (Pages Router, static export) |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion v12 |
| Contact | LinkedIn messaging; no site form |
| Deployment | GitHub Pages |
| Icons | Font Awesome 6 · Devicon |

---

## Features

- **Dark / Light mode** — persisted to `localStorage`, FOUC-free via inline script in `_document.js`
- **Animated hero** — profile photo, permanent professional title, and primary stack
- **Scroll progress bar** — thin accent line at the bottom of the nav
- **Active section highlighting** — nav links update as you scroll using `IntersectionObserver`
- **Animated count-up stats** — numbers animate when scrolled into view
- **Expandable IBM certifications** — professional cert cards with inline course lists (issuer verification links per course)
- **Expandable project cards** — measured text overflow and accessible project links
- **Back to top button** — fades in after 400 px scroll
- **Private CV requests** - LinkedIn contact without a public email address or message form
- **Fully static** — `next build` with `output: 'export'`, no server required

---

## Sections

| # | Section | Description |
|---|---|---|
| — | Hero | Name, permanent role, stats, social links, profile photo |
| 01 | About | Personal narrative, engineering philosophy, quick facts |
| 02 | Experience | Cassetex · Eutropia IT with verified metrics and detailed bullet points |
| 03 | Projects | Full-width featured DevBoard and five expandable Other Projects |
| 04 | Skills | Backend, Databases, DevOps & Cloud, Frontend, Engineering Practices, Soft Skills |
| 05 | Education | BSc in CSE — University of Asia Pacific |
| 06 | Certifications | IBM Professional Certs (expandable) + standalone courses |
| 07 | Awards | ICPC, Dean's Award, Photography |
| 08 | Contact | LinkedIn contact and CV requests |

---

## Project Structure

```
fayaj-nakib.github.io/
├── components/
│   ├── About.jsx            # Personal narrative + quick facts
│   ├── BackToTop.jsx        # Scroll-to-top button
│   ├── CallToAction.jsx     # Aurora-background CTA banner
│   ├── Certifications.jsx   # IBM expandable certs + standalone grid
│   ├── Contact.jsx          # LinkedIn contact and privacy information
│   ├── CursorGlow.jsx       # Mouse-following radial gradient
│   ├── Education.jsx        # Education timeline
│   ├── Experience.jsx       # Work history timeline
│   ├── Hero.jsx             # Landing section
│   ├── Nav.jsx              # Sticky nav with scroll progress
│   ├── ProjectCard.jsx      # Individual project card
│   ├── Projects.jsx         # Project grid
│   ├── SkillsNew.jsx        # Skills category grid
│   └── ThemeToggle.jsx      # Dark/light pill toggle
├── data/
│   ├── certifications.json  # Certs, courses (with PDF + verify URLs), awards
│   ├── education.json       # Education entries
│   ├── experience.json      # Work experience with bullet points
│   ├── projects.json        # Project list
│   └── skills.json          # Skill categories
├── pages/
│   ├── _app.js              # Global styles + JSON-LD structured data
│   ├── _document.js         # Dark mode FOUC script + fonts/icons
│   └── index.js             # Page layout
├── public/
│   ├── profile.jpg          # Profile photo
├── styles/
│   └── globals.css          # Tailwind v4 config, custom animations, dark variant
├── next.config.mjs          # Static export config for GitHub Pages
└── tailwind.config.mjs      # Content paths + darkMode (legacy — overridden by CSS)
```

---

## Content Updates

All content lives in JSON files under `data/`. Edit them directly to update the portfolio:

- **New project** → `data/projects.json`
- **New job** → `data/experience.json`
- **New certificate** → `data/certifications.json`
- **New skill** → `data/skills.json`

---

## Getting Started

Use supported Node.js 22 LTS (also selected by `.nvmrc` and GitHub Actions).
The lockfile is authoritative; use `npm ci` for reproducible installs.

```bash
# Install dependencies
npm ci

# Development server
npm run dev

# Production build + export
npm run build
```

Open [http://localhost:3000](http://localhost:3000).

### Contact privacy

Request CV opens Contact, where visitors can use LinkedIn messaging. No contact form or email address is published. LinkedIn may require an account. Original PDFs and the proposed public CV are private and excluded from the export.

---

## Design Tokens

| Token | Value | Usage |
|---|---|---|
| `brand-primary` | `#1E3A8A` | Buttons, active states |
| `brand-accent` | `#3B82F6` | Highlights, links, badges |
| Background (light) | `#F8FAFC` | Page bg |
| Background (dark) | `#0F172A` | Page bg dark |

---

## Deployment

Deployed to GitHub Pages via `next build` with `output: 'export'` (static HTML/CSS/JS, no server). Push to `main` branch to trigger deployment.

The workflow uploads only `out/`; the export privacy guard runs automatically after the build.

---

## License

Personal portfolio — not open-sourced.

## Author

**Md. Fayaj Nakib** · Full-Stack Software Engineer · Dhaka, Bangladesh  
[fayajnakib.com](https://fayajnakib.com) · [linkedin.com/in/fayajnakib](https://www.linkedin.com/in/fayajnakib/) · [github.com/Fayaj-Nakib](https://github.com/Fayaj-Nakib)


## Validation and content notes

Run `npm run lint` and `npm run build`; the deployable static files are in `out/`.
The workflow runs lint before building. Tailwind v4 uses `styles/globals.css`; the retained
legacy `tailwind.config.mjs` is not loaded by an `@config` directive.

Experience statistics are computed at build time from distinct months of employment,
excluding gaps and avoiding overlap. Published projects alone count toward the project total.
Rebuild to refresh date-based statistics. Framer Motion follows the system reduced-motion
preference; CSS animations and smooth scrolling are disabled under that preference.

Public CV/report originals are withheld pending redaction and owner review. The site
provides a Request CV action instead of linking to unreviewed documents. Original files are retained privately and are excluded from version control and deployment. Prior Git history and any existing deployment are unaffected until separately
addressed. The build checks that withheld PDFs do not re-enter `public/` or `out/`.

`npm run build` includes the export verification guard; `npm run verify:export` reruns it.
Preview the generated `out/` directory with a static HTTP server; `next start` does not
serve this export configuration. See the Batch 1 report for optional temporary browser
tooling and verification results. No test tooling is included in production dependencies.

See [`Release privacy summary`](docs/portfolio-audit/10-PRIVACY-CLOSURE-AND-RELEASE-PLAN.md) for current validation and remaining manual checks.

Historical UI findings remain in [`docs/ui-audit/REPORT.md`](docs/ui-audit/REPORT.md); original screenshots are archived privately. Current release preparation and verification are in [`Batch 1B release plan`](docs/portfolio-audit/10-PRIVACY-CLOSURE-AND-RELEASE-PLAN.md).
