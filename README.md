# LCAS website

The website for the **Landscape Crop Assessment Survey (LCAS)**. It is a static site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), and deployed to GitHub Pages.

Live URL (default config): `https://systems-agronomy.github.io/lcas-apt/`

## Quick start

```bash
npm install
npm run dev       # http://localhost:4321/lcas-apt/
npm run build     # static site → dist/ (+ search index + legacy redirects)
npm run preview   # serve the built site locally
```

Requires Node 20 or later.

## Project structure

```
.
├── .github/workflows/deploy.yml   # Build + deploy to GitHub Pages on push to main
├── astro.config.mjs               # Site URL, base path, markdown plugins
├── public/                        # Copied as-is to the site root
│   ├── downloads/
│   │   ├── forms/                 # XLSForm module files (.xlsx)
│   │   ├── code/                  # R scripts (.R, .Rmd)
│   │   └── data/                  # Harmonized dataset + variable dictionary
│   ├── publications/              # Publication PDFs
│   ├── reports/                   # Pre-rendered R Markdown reports (iframed)
│   ├── favicon.svg / favicon.ico
│   └── robots.txt
├── scripts/
│   └── write-redirects.mjs        # Post-build: old Jekyll URLs → new pages
└── src/
    ├── config.ts                  # ★ Site settings: email, links, stats, navigation
    ├── content.config.ts          # Content collection schemas
    ├── content/
    │   ├── modules/               # ★ One Markdown file per survey module
    │   └── toolbox/               # ★ One Markdown file per R workflow step
    ├── data/
    │   ├── people.json            # ★ Team members
    │   ├── datasets.json          # ★ Published datasets
    │   ├── publications.json      # ★ Publications
    │   ├── partners.ts            # Partner logos
    │   └── redirects.json         # Legacy URL map
    ├── assets/                    # Images processed/optimized at build time
    │   ├── images/  logos/  people/
    ├── components/                # Header, Footer, Icon, PageHeader, cards …
    ├── layouts/
    │   ├── BaseLayout.astro       # <head>, SEO, theme, header/footer
    │   └── DocsLayout.astro       # Sidebar + content + "On this page"
    ├── lib/                       # Small helpers (URLs, module/toolbox queries)
    ├── pages/                     # One file per route
    ├── plugins/                   # Markdown (rehype) plugins
    └── styles/                    # global.css (design tokens), prose.css, survey.css
```

★ marks the files you will edit most often.

## Editing content

### Survey modules (`src/content/modules/*.md`)

The filename sets the order and the URL. `07-site-crop-establishment.md` becomes `/modules/site-crop-establishment/`.

```markdown
---
title: "Irrigation"
order: 10
category: management        # setup | household | management | outcomes
icon: droplets              # any icon name from https://lucide.dev/icons
summary: "One sentence shown on cards and at the top of the page."
form: "/downloads/forms/df_irri_mgmt.xlsx"
---

1. **irrigation_source** (m): Which irrigation sources did you use?

    Choices: Canal, Tubewell, River, Pond

    Relevant: Only if the plot was irrigated

2. **irrigation_number** (i): How many irrigations did you apply?
```

Keep writing questions in this plain style. At build time, `src/plugins/rehype-survey.mjs` turns them into styled question cards:

- `**variable_name** (x):` becomes a variable chip plus a type badge. The codes are `t` text, `i` integer, `d` decimal, `s` single select, `m` multi-select, `da` date, `a` auto-filled, `c` calculated, `n` note.
- Indent `Choices:` 4 spaces under a question, as a separate paragraph. It becomes answer chips.
- `Relevant:`, `Calculation:`, `Constraint:` and `Required:` become labelled rows.
- A callout box:
  ```markdown
  > [!NOTE] Optional title
  > Text of the note.
  ```
  `NOTE`, `TIP`, `IMPORTANT` and `WARNING` are supported.

Every question gets an anchor, so you can link straight to it, for example `/modules/irrigation/#var-irrigation_source`.

### Toolbox steps (`src/content/toolbox/*.md`)

These use normal Markdown with fenced ```` ```r ```` code blocks, which get syntax highlighting and a copy button.

### Links inside Markdown

Write internal links from the site root, such as `/datasets/` or `/downloads/code/calc_yield.R`. The base path (`/lcas-apt`) is added automatically.

### People, datasets, publications

Edit the JSON files in `src/data/`. Put team photos in `src/assets/people/`, publication PDFs in `public/publications/`, and dataset files in `public/downloads/data/`.

### Site settings

`src/config.ts` holds the contact email, social links, headline stats, navigation and the Google Analytics ID.

## Deployment

The repository includes a GitHub Actions workflow. To set it up:

1. Push this project to the `main` branch of the GitHub repository.
2. In the repository, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to `main` then builds and publishes the site.

If you deploy under a different URL, set environment variables for the build:

```bash
SITE_URL=https://example.org BASE_PATH=/ npm run build
```

The old Jekyll site stays online at `https://systems-agronomy.github.io/lcas/`. `scripts/write-redirects.mjs` writes redirect pages for old page paths (for example `module_documentation/04_cropcut.html`) under the new base path, so they only take effect if the site is later served at `/lcas`.

## Features

- Responsive layout with a mobile menu and a collapsible docs sidebar
- Light and dark themes that follow the system setting, with a manual toggle
- Full-text search with [Pagefind](https://pagefind.app), opened with Ctrl/⌘ K or `/` (works on the built site)
- Filterable module, dataset and publication lists
- Optimized responsive images, a sitemap, Open Graph tags and canonical URLs
- Accessibility: skip link, landmarks, focus styles, reduced-motion support

## Notes for maintainers

- The contact email in `src/config.ts` is the address from the old site footer. Please confirm it before launch.
- Large files (publication PDFs and the 23 MB harmonized CSV) live in `public/`. If the repository grows too large, move them to Git LFS or a release asset and update the links.
