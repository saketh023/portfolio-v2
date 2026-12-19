# Portfolio V2 implementation plan

**Approved for local implementation · December 18, 2026** · Track progress in [TODOS.md](../TODOS.md).

**Implementation progress** — The shared shell, main portfolio, three project case studies and planned interactions are in place. The baseline below describes the repository at planning time. See the checklist for verification results and open release inputs.

**Approved layout update** — The main portfolio now renders at `/` as Home, Experience, Projects and Contact, in that order. Shared navigation and the command palette use section anchors. The original primary URLs redirect to their corresponding sections, and project case studies retain their shareable URLs. This supersedes the separate primary page layout below.

Build an independent static portfolio for Saketh Vadlamudi, Software Engineer. Keep the existing site live throughout development. Publishing, pushing, deploying and changing the domain each require explicit authorization.

## 1. Baseline and design decisions

The repository has a title-only README, project instructions, two local UI skills, the Monolith specification and Git ignore rules. There is no application, package manifest, lockfile, test suite or deployment configuration. The private profile, project inventory and four raw exports are ignored. The plan and DESIGN.md are trackable. Keep this plan free of private values and keep all build inputs independent of ignored files.

Reviewed all four HTML exports and their companion `image.png` files. The screenshots establish the visible desktop light-mode compositions. They show partial pages. Use the HTML for areas below the crop and interaction intent, and Monolith for other themes and responsive adaptations. No dedicated detail page, mobile, tablet, dark-mode or open palette captures were supplied. Paths below are relative to `design-reference/`. Preserve the originals untouched.

Apply owner decisions first, then AGENTS.md and Monolith, then approved screenshots, then export structure and behavior. DESIGN.md asks to preserve screen intent when details differ. Record deviations and seek approval for substantial changes. The three fonts, core palette, centered shell and reveal timing broadly agree.

### Desktop screenshot checkpoints

The inner preview measures about 1600 × 1000 image pixels. Its 1200px content span, 80px header and 35px monogram are consistent with a 1280 × 800 CSS viewport at 1.25× scale (960px content, 64px header, 28px mark). This is an inference to verify against the HTML. Keep the 1024px shell with 32px side padding. Exclude the surrounding gray margin and rounded preview frame from the site.

Across all four pages, align the outlined SV monogram and name with the left content edge. Group navigation on the right with a short red underline under the current link, followed by separate outlined palette and theme buttons. Preserve the compact red monospace introductions on the three inner pages.

| Screenshot and file dimensions | Details to compare at desktop width |
| --- | --- |
| `portfolio_home_hero/image.png` · 1627 × 1017 | Keep the status pill above a balanced multiline headline, followed by first-person copy, paired actions and a hairline above the direct links. Center the blueprint vertically against the entire left column. Preserve its header and footer rules, grid, crosshairs, dashed and solid paths and red waveform. The impact strip just enters the frame. Allow natural wrapping with real copy. |
| `portfolio_experience_timeline/image.png` · 1622 × 1027 | Bottom-align the résumé action with the intro, above a full-width rule. Each entry has its own vertical rule with a gap before the next. Align the node with the role heading. Reserve red for a confirmed current entry and use neutral past nodes. Preserve the compact outlined organization mark where available, summary, bullets and rectangular stack tags. |
| `portfolio_projects_showcase/image.png` · 1620 × 1023 | Filters sit above the full-width divider. Use a solid primary selection and outlined alternatives. The first flagship pairs a left text column and ruled action row with an inset diagram on the right. The second starts with the image on the left. Preserve the red category marker and case-study emphasis. Omit unsupported metric and star slots without leaving gaps. |
| `portfolio_contact/image.png` · 1612 × 1012 | Constrain the intro and its divider to 672 CSS px on desktop. Below, align equal-height email and logistics cards with paired actions and ruled label/value rows. Keep three equal linked tiles with right-aligned red icons. The screenshot confirms the collapsed form below them. Omit that section and its spacing until real delivery is approved. |

| Reference | Difference or gap | Proposed treatment |
| --- | --- | --- |
| All four screens | Fictional identity, contact details, metrics, sample URLs and relative HTML navigation. Résumé links can lead to Experience. | Replace every instance, including metadata, SVG labels, footer and commands. Use real routes and a separate approved PDF. |
| Shared shell | CDN Tailwind, remote fonts and icon font, repeated scripts, 1024px minimum height, desktop links at narrow widths, hidden small-screen palette trigger and fixed Mac hint. | Compile locally, share one shell, use natural height with viewport minimum, provide responsive navigation and platform hints. Display only implemented shortcuts. |
| Shared details | Exports use title case, uppercase labels, 24px small-screen gutters and varying palette borders. Monolith favors sentence case and provides a 16px mobile token. | Keep deliberate compact technical labels, normalize prose and actions, use one outlined dialog, keep 24px where it fits and reduce to 16px on narrow screens. |
| `portfolio_home_hero/code.html` | Two selected cards, a three-column impact strip and simulated telemetry values. AGENTS.md requests about four projects and prohibits fabricated numbers. | Extend the same two-column layout to two rows. Preserve the strip with three verified facts if available. Seek approval to omit it if unsupported. Keep the blueprint with nonnumeric illustrative details. |
| `portfolio_experience_timeline/code.html` | Three sample jobs and one degree, no distinct research treatment. | Extend the same timeline to real appointments and both degrees. Keep sector markers and chronology. |
| `portfolio_projects_showcase/code.html` | Modal details, single-category cards, mock stars, sample benchmark chart, embedded PNG and temporary remote image. Both PNG and HTML show pill filters. Monolith reserves pills for status and skills. | Preserve the pictured filter pills as the approved exception. Use static detail URLs and multi-category metadata. Retain the alternating compositions. Use a wide comparison row only with real evidence. |
| `portfolio_contact/code.html` | Optional form resets and claims delivery without sending. Clipboard success ignores failure. Response time and logistics are examples. | Preserve direct channels, omit the form and unsupported promises, confirm copy success only after the clipboard write resolves. |

Use UNSLOP UI during implementation to check grouping, hierarchy, clutter and motion. Use No Slop UI for final task and state review. Its linked stack recipes, banned patterns, colour palettes and review checklist are absent locally. Use the available SKILL.md files and project criteria. Preserve the SV mark, restrained red, technical tags, sector labels, registration marks, telemetry waveform and signature reveal. Generic dashboard rules, font swaps, color ratios and UI kits do not drive this design.

## 2. Architecture and dependencies

**Recommend static Astro, strict TypeScript and locally compiled Tailwind CSS with CSS custom properties.** Each route renders complete HTML at build time. Use ordinary links and small component-scoped browser scripts. A content change requires a rebuild, a good fit for a curated portfolio with no visitor accounts or server writes.

| Choice | Reason and cost |
| --- | --- |
| `astro`, `@astrojs/sitemap` | File routes, reusable templates, image processing, Markdown and generated sitemap. No server adapter or client router planned. |
| `tailwindcss`, `@tailwindcss/vite` | Compile layout utilities locally. Keep type roles, tokens, illustration styles and transition pseudo-elements in CSS to avoid repeating utility combinations. |
| `typescript`, `@astrojs/check` | Strict content contracts and Astro template checks. |
| `eslint`, `eslint-plugin-astro`, `typescript-eslint`, `@playwright/test` | Lint Astro and TS, then exercise the built site across browser engines. Keep these development-only. |
| Native dialog, links, buttons and TypeScript | Enough for navigation, search, filters, copy and theme. Requires explicit keyboard and fallback tests. Defer React and hydration until a specific isolated interaction warrants the runtime and receives approval. |

Propose npm with one committed lockfile given the empty baseline. At setup verify compatible stable package and Node versions locally and on Vercel, pin the runtime and document scripts in README. No MDX, CMS, database, messaging service, UI library, animation library or client search dependency.

Proposed layout, added as needed after approval

```text
astro.config.mjs     tsconfig.json     eslint.config.js     playwright.config.ts
package.json         package-lock.json
src/
  pages/
    index.astro      experience.astro    contact.astro
    projects/index.astro                 projects/[slug].astro
  layouts/           SiteLayout.astro    CaseStudyLayout.astro
  components/
    shell/           Header, Footer, Monogram, ThemeToggle, CommandPalette
    work/            ProjectCard, FlagshipProject, ProjectFilters, ProjectFigure
    home/            Hero, ArchitectureIllustration, TechnicalFocus
    experience/      TimelineEntry, Education
    shared/          Icon, ActionLink, StackList
  data/              profile.ts, experience.ts, education.ts, skills.ts, navigation.ts
  content.config.ts
  content/projects/  one Markdown entry per cleared project
  styles/            tokens.css, global.css
  scripts/           shared theme controller and other behavior where needed
  assets/            project images and diagrams
public/              approved fonts, licenses, favicon, social image, public résumé
tests/               Playwright journeys, output checks and visual comparisons
```

SiteLayout owns head, pre-paint theme setup, skip link, shell and main landmark. CaseStudyLayout composes it. Derive navigation, active states and palette destinations from one route list. Use native anchors for destinations and buttons for actions. Keep one-off sections in their page until extraction improves readability.

## 3. Monolith implementation

- Map the complete DESIGN.md color tables to root CSS variables and expose semantic utilities. Light/dark pairs include canvas #F9F9F9 / #131313, ink #111111 / #FFFFFF, primary #000000 / #FFFFFF, accent #C81E1E / #EF4444. Use raised #FFFFFF / #1D1D1D and nested #F3F3F3 / #282828. Reserve dark #070707 for recessed areas. Use semantic outlines, 1px rules, 0–8px corners and 12px only for specified larger surfaces.
- Preserve the exact weights, tracking and leading from DESIGN.md using scalable units. Mona Sans display sizes are 56/62 and 40/46 desktop, 32/38 and 28/34 mobile, with 28/22 headlines and 18/16 titles. Commissioner body sizes are 18/28, 15/24 and 13/20 with 14/12/11 labels. Red Hat Mono 13/20 and 11/16 with tabular numbers serves compact metadata. Reserve small text for secondary information.
- Center a 1024px border-box shell with 32px desktop padding, 12 columns, 4/8px spacing increments and an opaque sticky 64px header. Use 48px page padding, 64px Home section gaps, 48px Experience and Contact gaps and the Projects export’s tighter 32px header-to-grid gap. Keep 24px card spacing where shown.
- Start with the export's medium and large breakpoints around 768 and 1024px. Collapse the header when the real name and links crowd. At tablet width test two-column cards and split timeline with actual copy. Stack oversized compositions early. On phones preserve reading order, wrap filters and long addresses, stack dates above entries and keep diagrams legible with captions and a full-size link where needed.

## 4. Routes and public content

| Route | Composition and behavior |
| --- | --- |
| `/` | 7/5 intro and engineering SVG. Lead with name, role and concise first-person positioning. Include projects, résumé and direct contact. Keep the optional status and impact strip evidence-dependent. Follow with selected work, 3/5/4 date-role-organization preview linked to Experience and three technical focus columns covering full stack, distributed systems and applied AI. |
| `/experience` | Timeline heading and PDF action, 4/8 metadata and narrative columns with fine rule and markers. Reverse chronological roles with short contributions and relevant skills. Distinguish Stony Brook research appointments from industry work, keep the two NYC ACS internships distinct under a shared identity, include FIS and compact Stony Brook and HITS education. |
| `/projects` | Filter row, two full-width 6/6 flagships with diagram on the right then screenshot on the left, followed by a two-column archive. Derive counts from visible public records. Show only usable case study, source and demo links. |
| `/projects/[slug]` | Generate paths only for reviewed substantive Markdown bodies. Adapt the export’s modal hierarchy into a readable article with project title, summary, stack, problem, personal contribution, architecture, trade-offs, failure cases, testing, supported outcomes, limitations and return link. Omit unavailable sections. Review the first detail page before replicating. |
| `/contact` | 7/5 email and general location split, then three equal LinkedIn, GitHub and résumé links. Keep selectable email and mailto available without clipboard access. Use only confirmed availability and logistics. |

Use typed public data for identity, links, roles, organization IDs, date ranges, research classification, education and curated skills. Derive previews from the same records. Keep precise dates only where supported. Never import the private files, spread raw records into browser scripts or ship internal verification fields.

Use one Astro content collection for projects. Validate unique stable slugs, title, summary, category list, stack, optional status, homepage order, flagship order, approved URLs and local media with alt text. Keep long-form prose in the same entry. Validate order collisions, malformed links, missing assets and empty detail bodies at build time. Summary-only entries can link to verified repositories without a case-study action. Keep drafts outside the public collection.

### Proposed editorial order and evidence

1. Distributed Transaction Processing System and Document Copilot are the first flagship and case-study candidates. Verify the Go implementation, shard coordination and test assumptions for the former. Confirm retrieval and citation behavior and capture a sanitized answer for the latter.
2. Event Ticketing Platform is third. Verify inventory and validation flows before describing them. PROJECTS.md favors Restaurant Review Platform fourth pending readiness, while PROFILE.md recommends ClinBridge. Prefer Restaurant Review after checking its frontend and completion. If unavailable, propose Linear PBFT or Insurance Claim Agent subject to evidence and owner selection.
3. Add archive entries selectively. Check Raft language and source, Ops Copilot identity, missing repositories, collaborative ownership and research permissions before inclusion. Keep unresolved entries out. Do not promote employer work as a personal project.
4. Review actual repositories, README files, code, tests and deployment configuration during content work. Confirm individual contributions. Require reproducible conditions and results for benchmarks. Omit conflicting employment numbers, awards and unverified technologies. Validate public links and demos as an anonymous visitor. Keep evidence notes private.

## 5. Interaction contracts and accessibility

- **Theme.** Apply a valid saved `monolith-theme` preference before paint, otherwise follow system preference, including changes until explicit selection. Handle denied storage, synchronize root color scheme, toggle icon and accessible name. Provide CSS system defaults without scripting. Use a single controller for header and palette actions.
- **Reveal.** Measure the toggle center and distance to the farthest viewport corner. Clip the new root snapshot above the old one from radius zero to full coverage over 450ms with `cubic-bezier(0.22, 1, 0.36, 1)`. Disable default crossfade and competing transitions. Guard rapid triggers, clean up on success or rejection and apply the intended theme once if unsupported or interrupted. Switch instantly under reduced motion. Keep normal feedback near 120ms and surface entry at most 200ms.
- **Navigation.** Mark the current page, associate detail routes with Projects, and provide a keyboard-operated mobile disclosure with expanded state, Escape and focus return. Preserve accessible navigation with scripts disabled. Offset anchored content and focus for the sticky header.
- **Palette.** Expose a labeled trigger on all widths with Cmd+K or Ctrl+K hint. Open a native modal dialog by trigger or either chord. Focus search, filter the shared destinations and theme action, announce no results, support arrows, Enter and Tab/Shift+Tab, contain focus, close on Escape and restore the opener. Close before toggling theme. Avoid unimplemented letter shortcuts and duplicate overlays.
- **Filters.** Show All, Distributed systems, Full stack and Applied AI. Add Platform & developer tools and Data & research when populated. Map narrower tags separately. Single-select native buttons with pressed state and visible non-color cue match any category in each record. Filter the whole showcase in place, preserve ordering and focus, hide unmatched links from keyboard navigation and announce result count. Provide an All reset. Without scripts show all projects and omit inactive controls.
- **Feedback.** Announce successful copies politely. On failure leave the address selectable and explain manual copying. No fabricated delivery state. Include meaningful headings, accessible icon names, SVG descriptions or decorative hiding, visible focus, approximately 44px primary touch targets and no reliance on hover or color alone.

## 6. Discovery, performance and verification

Use unique titles and descriptions with Saketh’s name, role and page topic. Generate absolute canonical and Open Graph URLs from the intended production origin `https://sakeva.tech`, stripping query state. Provide a local social image, SV favicon, robots policy and sitemap containing only published routes. Keep previews noindex and verify production indexing separately.

Self-host licensed WOFF2 files with fallbacks, swap and selective preload. Use a consistent local SVG icon subset. Optimize real images through Astro with dimensions, responsive sizes and lazy loading below the fold. Keep the hero SVG crisp. Check network requests, font rendering, layout shifts and JS size on a cold mobile load. Avoid remote runtime dependencies and Base64 payloads.

**Every phase after setup** runs proposed `npm run lint`, `npm run check`, `npm run build` and `npm test` against the built preview. Add tests with each feature. Inspect rendered output and report commands, failures, omissions and deviations before advancing. Keep comparison captures outside public output.

- First render the unmodified exports from an isolated reference root at 1280 × 800 CSS px with a 1.25 device scale factor. Wait for fonts and images, record failed CDN assets and check the inferred scale against the PNGs using header height and content edges. Compare each implementation at the same calibrated settings, light theme, scroll top, dialogs closed and All selected. Compare the visible area against each PNG using the checkpoints above. Account for real copy and changed item counts without forcing line breaks or fixed heights.
- Separately review full pages at 390, 768 and 1440px in both themes, including narrow reflow and 200% zoom. Use HTML and Monolith for regions and states outside the supplied captures. Document differences and establish regression snapshots only after visual review.
- Exercise Chromium, Firefox and WebKit with Playwright. Test direct loads, reloads, back navigation, mobile menu, both shortcuts, focus restoration, no matches, all filters, multi-category entries, detail links, clipboard denial and PDF access. Check console errors, broken assets, horizontal overflow and layout shifts.
- Test system light/dark, explicit overrides, persistence across routes, disabled storage, rapid toggles, missing or rejected transitions, reduced motion and scripts disabled. Manually inspect reveal origin and first paint. Check keyboard-only and screen-reader journeys. Measure WCAG AA contrast of normal text at 4.5:1, large text and required controls/focus at 3:1. Where red fails, use readable ink with a red marker.
- Inspect generated HTML, bundles, metadata, sitemap and assets for private files, placeholder links, fictional copy, misleading actions and stale data. Verify external destinations separately from deterministic local tests. Review the final build with No Slop UI from the same starting states in each theme.

## 7. Phases and acceptance gates

| Phase | Deliverable | Exit criteria |
| --- | --- | --- |
| 0. Planning | This proposal | Owner approves local work and proposed visual reconciliations. |
| 1. Foundation | Static tooling, tokens, fonts, shared shell, reference captures and initial tests | Clean build and checks, responsive shell and correct type, colors and SV geometry in both themes. |
| 2. Primary pages | Four layouts, shared components and typed data contracts | Compare real available copy at all target widths. Navigation works, layouts reflow and missing content leaves no dummy controls. |
| 3. Verified content | Reviewed public records, authentic media, case studies, metadata and sitemap | Every published claim and action has support. Detail URLs build and reload. Flag unresolved launch assets explicitly. |
| 4. Interactions | Theme reveal, mobile menu enhancements, palette, filters and clipboard feedback | Interaction matrix passes including keyboard, fallback, error and reduced-motion paths. |
| 5. Final local review | Visual, accessibility, performance and output audit | Resolve regressions, review deviations, verify required contact and résumé assets, document remaining limits and obtain preview authorization. |
| 6. Vercel preview | Separate V2 project after explicit approval | Verify clean install and static build to `dist/`, preview isolation, noindex, deep links, assets and browser smoke tests. No production domain changes. |
| 7. Migration | Separate owner-approved cutover and rollback procedure | Confirm domain, HTTPS, redirects, canonical URLs, indexing and key journeys after cutover. Roll back on material failures. |

For preview, exclude private context and raw exports from uploads, use only reviewed source and avoid automatic production publishing. Before migration, inventory existing URL paths, hosting and domain assignments with permission. Agree on redirects, record the previous deployment and DNS values, confirm rollback access and prepare a tested V2 release. Change only explicitly approved domain bindings or necessary DNS records. Preserve unrelated records and keep V1 available for rollback. Recheck the public site and restore the recorded configuration if required under the approved rollback plan.

## 8. Owner decisions and missing inputs

- **Approved for implementation** Architecture, phase order, four-card Home adaptation, evidence-dependent impact strip, pictured filter pills, article treatment and direct-contact approach.
- **Before content sign-off** choose the fourth project, confirm project readiness and attribution, current appointment dates, public email, location, availability and work preferences. Resolve disputed details only if they will be used.
- **Before release** supply or approve the public résumé PDF, sanitized project imagery, verified diagrams and any organization marks. Local font binaries, icon assets, favicon and social image are absent. Source licensed files and derive the mark from the inline SV reference after approval. Use text for unavailable organization logos. No live demo is assumed.
- **Before external changes** obtain explicit permission for the specific push or deployment and separate approval for production migration. No external project verification, browser runs, installation or deployment was performed during planning.
