# Portfolio V2

Static Astro portfolio for Saketh Vadlamudi. The main page brings Home, Experience, Projects and Contact together in one responsive Monolith layout. Individual case studies have shareable URLs under `/projects/[slug]`. See [TODOS.md](TODOS.md) for implementation status.

## Local development

Use Node 26.13.0 (see `.nvmrc`) and npm 11.20.0. Run commands from the repository root.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. The system color preference selects the theme before paint. Use browser emulation or your OS settings to check both themes.

## Verification

Install browser binaries once and repeat after Playwright upgrades.

```sh
npx playwright install --only-shell chromium firefox webkit
npm run lint
npm run check
npm run build
npm test
```

Playwright serves the existing `dist/` on 127.0.0.1:4323. Rebuild after edits and stop any manual Astro preview before testing. Run `npm run preview` for manual inspection.

The optional `node tests/calibrate.mjs` command needs the four local Stitch exports and network access for their remote assets. It renders the references at 1280 × 800 CSS pixels and 1.25× scale. Compare the resulting images in `test-results/reference/` with the supplied PNGs excluding the outer frame. Playwright clears test results on its next run.

## Source layout

- `src/layouts/` and `src/components/shell/` own the shared page structure.
- `src/data/` holds public identity and navigation. Private source materials stay outside the build.
- `src/content/projects/` holds validated project entries shared by Home and Projects.
- `src/styles/tokens.css` maps Monolith roles to CSS variables and Tailwind utilities. Use the display, body or mono font class alongside the corresponding text size.
- Fontsource supplies locally bundled variable WOFF2 files. The three font licenses ship under `public/licenses/`.

Only the generated `dist/` is site output. Local builds and tests require no private profile files, Stitch exports or deployment credentials.

Builds default to `noindex` for preview. During the approved production cutover, set `PORTFOLIO_INDEXABLE=true` for the production build so the pages can be indexed, the homepage includes the Google Search Console verification tag, and `robots.txt` advertises the sitemap. The Search Console sitemap path is `/sitemap-index.xml`.
