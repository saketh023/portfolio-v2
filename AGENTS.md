# Portfolio V2 — Project Instructions

## Objective

Build and maintain Saketh Vadlamudi's personal software engineering portfolio at https://sakeva.tech. Present a balanced engineering identity across full-stack development, distributed systems, and applied AI.

This is a new implementation of an approved Google Stitch design, not an invitation to redesign the website. Develop it independently of the existing live portfolio.

## Sources of truth

- `design-reference/`: Approved Google Stitch HTML, screenshots and assets.
- `design-reference/DESIGN.md`: Monolith design system, if available.
- `context/PROFILE.md`: Professional and educational content reference.
- `context/PROJECTS.md`: Project descriptions, repositories, technical details and case study references.
- `context/IMPLEMENTATION_PLAN.md`: Approved implementation roadmap, once created.
- Existing application code: Established implementation and deployment conventions, once present.

Preserve the original design-reference files as read-only references. Inspect the actual directory structure rather than assuming filenames. Do not publish internal verification notes or uncertain information. If a source is missing or conflicting, request clarification when it materially affects the implementation.

## Design precedence

When visual guidance conflicts, use this order:

1. Explicit user requirements and approved design decisions.
2. Monolith design specification.
3. Approved Stitch screenshots.
4. Exported Stitch HTML as a layout and interaction reference.
5. UNSLOP UI and No Slop UI guidance.
6. Framework and component-library defaults.

Accessibility, security and functional correctness must be maintained throughout. The export is a reference, not production-ready code. Reimplement it as maintainable components. Do not redesign approved screens or remove intentional creative elements solely to satisfy generic UI guidelines.

## Design requirements

- Preserve the minimalist editorial Monolith aesthetic.
- Retain Mona Sans for headings, Commissioner for body text and Red Hat Mono for technical metadata.
- Retain monochromatic light and dark themes with restrained red accents: #C81E1E in light mode and #EF4444 in dark mode.
- Preserve the SV monogram, split-layout hero, engineering-inspired illustrations, editorial experience timeline and flagship project layouts.
- Preserve the approved spacing, typography, content width, color tokens and hierarchy. Adapt layouts responsively without losing their visual identity.
- Prefer whitespace, typography and alignment over unnecessary containers.
- Avoid gratuitous gradients, glassmorphism, glowing shadows, decorative labels and excessive animations.
- Preserve intentional creative details, including subtle motorsport-inspired elements.
- Use consistent functional icons and authentic project visuals.
- Support desktop, tablet and mobile layouts, including responsive navigation and readable text in both themes.

## Preferred technology stack

- Astro for static rendering, routing and content-driven pages.
- TypeScript for application code and typed content models.
- Tailwind CSS and CSS custom properties for styling and semantic tokens.
- React only for interactive components that benefit from it.
- Markdown/MDX or Astro content collections for project case studies, where useful.
- Playwright for browser-based and interaction testing.
- Vercel for hosting and deployment.

Treat these as preferred choices to evaluate during initial planning, not a mandatory dependency list. Inspect the repository and explain any material deviation before implementation.

## Engineering requirements

- Prefer static rendering and minimal client-side JavaScript.
- Prefer framework-native features over additional dependencies when sufficient.
- Build reusable components and shared layouts; avoid duplicated navigation, footer, theme and interaction logic.
- Centralize semantic light/dark tokens, typography, spacing, theme state and responsive conventions.
- Keep portfolio content separate from presentation components.
- Use TypeScript and follow established project configuration and package-manager conventions.
- Use locally compiled CSS rather than the Tailwind CDN from the Stitch export.
- Remove fixed mockup viewport heights; use responsive layouts.
- Replace large embedded Base64 images with optimized local assets where appropriate.
- Avoid unnecessary abstractions, global state libraries, databases and backend services.
- Keep secrets out of source code and client bundles. Keep private reference files out of public directories and deployment output; gitignore references containing private or unverified information.
- Maintain Vercel deployment compatibility. Do not modify the existing live portfolio or production deployment configuration.

## Website architecture

Implement these primary routes:

- `/`: Homepage with introduction, selected work, experience preview, technical focus and clear résumé/contact links.
- `/experience`: Professional experience, academic research and education.
- `/projects`: Flagship projects and filterable project archive.
- `/projects/[slug]`: Individual, shareable project case studies.
- `/contact`: Professional contact information, social links and résumé access.

Use shared navigation, footer, layout and design-system components across pages.

Keep professional experience, education, skills, projects and links in centralized typed content. Feature a curated selection of approximately four projects on the homepage. Use PROFILE.md and PROJECTS.md as content references.

Do not introduce additional major pages, a blog or interactive systems playground without approval. These can be separate enhancements following the core implementation.

## Interactions and accessibility

- Implement persistent light/dark theme switching using the system preference for the initial visit. An explicit saved preference takes priority.
- Preserve the circular theme reveal from the theme toggle using the View Transition API where supported, with an approximately 450ms ease-out animation and a graceful fallback.
- Prevent flashing, overlapping transitions and layout shifts; respect `prefers-reduced-motion`.
- Provide keyboard-accessible navigation, visible focus indicators, semantic landmarks and accessible names.
- Support Ctrl+K and Cmd+K for the command palette, with platform-appropriate shortcut hints, keyboard navigation, Escape dismissal, focus containment and focus restoration.
- Ensure mobile navigation, project filtering, project links and case-study routes work.
- Make the résumé, GitHub, LinkedIn and email links functional. Display live-demo buttons only for verified, accessible demos.
- Prefer direct contact options. Do not include a contact form unless it has a real delivery mechanism and accurate submission, error and success states. Never simulate successful delivery.
- Avoid inert controls, fabricated statistics and placeholder links in the released site.

## Content integrity

- Never invent employment details, metrics, credentials, job titles, project features, dates, awards or GitHub statistics.
- Remove all fictional Soren Vance content, sample companies, generated project statistics and placeholder URLs before release, including metadata and accessibility labels.
- Use real screenshots and implementation-accurate architecture diagrams. Clearly distinguish illustrative simulations from working applications.
- Consult actual repository documentation and code when verifying project details. Treat reported benchmark claims as unverified until supported by appropriate test evidence.
- Clarify unresolved conflicts between sources. Omit unverified claims instead of guessing.
- Do not expose confidential employer information, sensitive personal information, secrets or unpublished research data.
- Use an approved public résumé PDF rather than a private or company-specific application resume.
- Keep writing concise, natural and outcome-oriented; avoid hype and redundant labels.

## UI skills

- Use the repository-local `unslop-ui` skill as a guardrail against unnecessary visual clutter during UI implementation.
- Use `no-slop-ui` for the final visual, usability and functional review.
- Apply the skills only where relevant to frontend design and implementation.
- Preserve the established Monolith design. Do not indiscriminately apply operational dashboard restrictions to this personal portfolio.
- Do not introduce libraries, frameworks, palettes or fonts solely because a generic skill recommends them.
- If a skill or one of its referenced resources is unavailable, report the limitation and use the approved project guidance.

## Workflow

1. Inspect the repository, existing instructions, reference screens, design tokens and content files before modifying application code.
2. For the initial build, create `context/IMPLEMENTATION_PLAN.md` covering architecture, dependencies, proposed file structure, implementation phases, verification tasks and acceptance criteria.
3. Wait for user approval of the initial plan before implementation.
4. Implement one coherent phase at a time: foundation and design system, primary pages, verified content, interactions, then final review.
5. Follow the approved plan and preserve unrelated changes. Seek approval before major architecture changes, new frameworks, substantial visual deviations or scope expansion.
6. Run relevant checks at the end of each phase and inspect rendered output where available.
7. Report changes, assumptions, commands run, verification results and remaining issues. Update the implementation plan with completed tasks when appropriate.
8. Do not push, deploy, change DNS, connect the custom domain or modify the existing production site without explicit user approval.

## Quality and acceptance criteria

Before considering a relevant phase complete:

- Run the configured lint, type checks, tests and production build. Use the repository's established package manager and scripts.
- Inspect actual rendered pages with browser-based tools, ideally Playwright. Compare reference and implementation at equivalent viewport sizes and themes.
- Test representative mobile (375px or 390px), tablet (768px) and desktop (1440px) widths, in both light and dark modes where relevant.
- Fix unintended overflow, clipping, layout shifts, alignment inconsistencies and unreadable text.
- Verify contrast, accessible labels, keyboard interactions and focus behavior.
- Test theme persistence, unsupported-browser fallbacks and reduced-motion behavior.
- Test navigation, project filters, case studies, the command palette and external links.
- Verify image loading, descriptive alt text and sensible asset sizing.
- Include accurate page titles, descriptions, canonical URLs, Open Graph metadata, sitemap and favicon as appropriate.
- Ensure no fictional content, unverified metrics, broken links, private information or unfinished controls remain in production output.
- Report what actually passed and what remains untested. Never claim functionality or visual fidelity based solely on compilation.

Keep the implementation simple, polished and faithful to the approved design. Favor accurate content and reliable functionality over additional decoration or feature scope.
