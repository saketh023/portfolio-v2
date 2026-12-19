# Portfolio V2 checklist

**Next step** — Obtain separate authorization for a Vercel preview.

**Current layout** — Home, Experience, Projects and Contact share one scrollable page. The three old primary URLs redirect to their sections, and case studies retain individual URLs.

Follow [AGENTS.md](AGENTS.md), the [implementation plan](context/IMPLEMENTATION_PLAN.md) and [Monolith](design-reference/DESIGN.md). Work through one phase at a time. Check off completed tasks, update the next step and record verification results before moving on. Keep private notes and reference files out of the site and Git history.

## Phase 0 — Planning

- [x] Review repository configuration, content references, UI skills and all four Stitch HTML exports and screenshots.
- [x] Document architecture, design decisions, missing assets, verification and release steps.
- [x] Obtain approval for local implementation and create this checklist.

## Phase 1 — Foundation and design system

- [x] Confirm compatible Node and npm versions. Set up static Astro with strict TypeScript, npm lockfile and documented local commands.
- [x] Configure Tailwind through Vite, sitemap generation, Astro checks, ESLint and Playwright. Keep React out of the initial dependencies.
- [x] Establish the planned source directories and ensure clean builds work without ignored reference files.
- [x] Source licensed local Mona Sans, Commissioner and Red Hat Mono fonts. Define semantic light/dark colors, type, spacing, radii and motion in CSS.
- [x] Build the shared layout, head, skip link, SV mark, sticky header, active navigation, footer and responsive 1024px shell. Provide usable links without JavaScript.
- [x] Apply system theme defaults before first paint. Reserve the same space for controls in both themes.
- [x] Calibrate the four desktop PNGs against the unmodified exports starting at 1280 × 800 CSS pixels and 1.25× scale. Exclude the preview frame.
- [x] **Exit** — Run the local checks below. Verify shell alignment, fonts, mark, theme colors and responsive behavior in the browser.

**Phase 1 verification, December 18, 2026**

- Lint, Astro checks, static build and 27 Playwright tests passed. A separate offline clean install and build succeeded without private inputs. All four exports measured 1024px shell width, 64px header height and a 28px mark. One external sample image failed in the Projects reference.
- Tested 390, 768, 1280 and 1440px in both themes across Chromium, Firefox and WebKit. Navigation also worked without scripts. Windows WebKit skipped the first link on Tab. The test verifies DOM order, programmatic focus, visibility and Enter activation there. Recheck native keyboard traversal on Safari during final review.
- Recheck the four moderate npm audit findings in Astro's SVG dependencies before release. The suggested forced downgrade was avoided.

## Phase 2 — Primary pages

- [x] Define typed public profile, links, employment, research, education and skill records. Set up a validated Astro project collection and shared card, figure and timeline components.
- [x] Build Home with the 7/5 hero, blueprint, waveform, direct links, four selected-work slots, experience preview and three technical focus areas. Include the impact strip only with verified facts.
- [x] Build Experience with the 4/8 timeline, segmented rules, role markers, distinct research appointments, both internships, FIS and education.
- [x] Build Projects with alternating full-width flagships and two-column archive. Defer the pictured pill controls to Phase 4.
- [x] Build Contact with the constrained intro, 7/5 direct channels and available social tiles. Omit the simulated form and unavailable actions.
- [x] **Exit** — Run local checks. Compare each route against its screenshot and use the HTML for cropped sections. Confirm navigation, natural text wrapping and stacked mobile layouts.

**Phase 2 verification**

- Lint, Astro checks, static build and all 27 Playwright tests passed. Checked all four routes at 390, 768, 1280 and 1440 CSS pixels in light and dark modes in Chromium, Firefox and WebKit. Compared the desktop light captures with the four Stitch PNGs and reviewed the responsive layouts.
- Home features Restaurant Review Platform as the provisional fourth project. Contact uses LinkedIn and GitHub while public email, logistics and the résumé await confirmation. The impact strip is omitted pending verified facts. The Document Copilot card uses a retrieval diagram pending a real screenshot. Project links currently lead to the supplied repositories, with external verification and case studies scheduled for Phase 3.

## Phase 3 — Verified content and case studies

- [x] Confirm the public email and résumé link with Saketh.
- [ ] Confirm location, availability, work preferences and appointment dates before adding those details.
- [x] Verify public repositories against source, documentation and test definitions. Keep repository links and omit unsupported benchmark results and demo links.
- [x] Review Distributed Transaction Processing System, Document Copilot and Event Ticketing Platform. Use Saketh’s selection of Linear PBFT Distributed Ledger as the fourth Home project.
- [x] Curate the archive. Validate slugs, category mapping, ordering, repository URLs, screenshot paths and alt text. Derive previews and case-study links from the same records.
- [x] Capture the Event Ticketing Platform organizer UI locally and update the source-based transaction and retrieval diagrams.
- [ ] Obtain an authentic Document Copilot chat screenshot and authorized organization marks if supplied. Use diagrams and text in the current build.
- [x] Generate `/projects/[slug]` only for reviewed articles. The three case studies describe implementation, trade-offs, available tests and limitations.
- [x] Add unique metadata, canonical URLs, the Open Graph image, SV favicon, sitemap and environment-specific indexing rules.
- [x] **Local exit** — Lint, Astro checks, static build and 33 Playwright tests passed. Reopened each case study across Chromium, Firefox and WebKit at mobile and desktop widths, checked return links and the optimized screenshot, and inspected the build for private reference markers and fictional Stitch copy. Verified both indexing modes and recorded remaining release inputs in ignored context.

## Phase 4 — Interactions and accessibility

- [x] Persist explicit theme choice and track system changes until overridden. Synchronize the toggle, accessible label and palette action.
- [x] Implement the 450ms circular reveal from the toggle to the farthest corner. Test rapid clicks, denied storage, unsupported or rejected transitions and instant reduced-motion switching.
- [x] Add mobile menu disclosure, expanded state, Escape dismissal and focus restoration.
- [x] Implement the native command dialog, platform hint, Ctrl+K and Cmd+K, search, empty results, arrow keys, Enter, Tab containment, Escape and focus return.
- [x] Filter the full showcase by category membership. Expose pressed state, preserve focus and ordering, announce counts and support All reset. Show all projects without JavaScript.
- [x] Add copy-email feedback after successful writes and a selectable fallback on denial. Both paths passed with a test address. Contact will display the control when a public email is approved.
- [x] **Exit** — Lint, Astro checks, static build and 57 Playwright tests passed in Chromium, Firefox and WebKit. Covered keyboard, touch, reload, back navigation, failure paths and disabled scripts. Reviewed rendered desktop filters and palette and the dark mobile header.

## Phase 5 — Final local review

- [x] Apply No Slop UI to the main visitor journeys. Compare the four primary pages with the approved desktop captures and record differences in the ignored Phase 5 review notes.
- [x] Verify keyboard navigation, browser accessibility trees, focus visibility, 44px header targets, reflow at widths equivalent to 200% zoom and contrast in both themes. Check reduced motion and first paint.
- [x] Inspect cold mobile loads, fonts, images, layout shifts, JavaScript size and console errors. Correct the initial Projects layout shift and add a regression test.
- [x] Check internal links, GitHub destinations, metadata, sitemap and generated files. Verify that unavailable actions and private reference material are absent.
- [x] Repeat local checks in an isolated clean npm install without private references. Lint, type checks, static build and all 60 Playwright tests passed across Chromium, Firefox and WebKit.
- [x] Verify spoken announcements using NVDA and Chrome for skip navigation, project filtering, the command palette and Contact.
- [x] Check the LinkedIn destination. The URL matches Saketh’s public GitHub profile and reached LinkedIn’s sign-in wall in a signed-out Chrome session. Access behind sign-in remains unverified.
- [x] Publish the owner-approved email in the local Contact page and verify the mail link plus successful and denied clipboard writes across all three browsers.
- [x] Add the owner-approved résumé link to Home, Experience and Contact. Verified anonymous access to the Drive viewer and confirmed the download is a PDF. The final cross-browser suite passed all 63 tests.
- [x] Recheck npm advisories and current package versions. Four moderate findings remain in Astro’s build-time SVG dependency chain. No compatible update was available on December 19, 2026.

## Phase 6 — Vercel preview

- [ ] Obtain explicit authorization before any push or preview deployment.
- [ ] Configure an isolated V2 preview without the production domain or automatic production publishing. Exclude private files and raw references.
- [ ] **Exit** — Verify clean build to `dist/`, preview noindex, deep links, assets, résumé and browser journeys. Confirm V1 remains live.

## Phase 7 — Production migration

- [ ] With permission, inventory existing routes, domain bindings and DNS values. Prepare redirects, the tested release and a rollback procedure that retains V1.
- [ ] Obtain separate explicit approval for the production deployment, domain changes and rollback procedure before cutover.
- [ ] Apply only approved changes. Preserve unrelated records.
- [ ] **Exit** — Verify HTTPS, redirects, indexing, canonical URLs, sitemap and key journeys on the public domain. Use the approved rollback procedure if material failures occur.

## Local checks for phases 1–5

1. Run `npm run lint`, `npm run check`, `npm run build` and `npm test` against the built preview as applicable. Extend Playwright coverage with each feature.
2. Inspect relevant pages in Chromium, Firefox and WebKit at 390, 768 and 1440px in light and dark modes. Check clipping, overflow, alignment, loaded assets and visible focus.
3. Use UNSLOP UI during implementation while retaining Monolith’s intentional details. Compare desktop light mode with the calibrated screenshots. Keep captures outside public output.
4. Report commands run, results, skipped checks, deviations and outstanding issues. Keep each exit item open until its acceptance criteria are met.
