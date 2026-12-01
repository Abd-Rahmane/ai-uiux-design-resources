# Kiln design stack

Decision record produced by the `design-stack` skill from [`BRIEF.md`](BRIEF.md) on 2026-12-01. Every tool named here was returned by `skills/design-stack/shortlist.py`. Nothing has been installed; section 6 is a proposal.

This was a fully automatic run. Where the skill says to ask the user, the conservative default was taken and recorded in section 1 as an assumption, and the question is repeated in section 5.

## 1. Requirement profile

| Dimension | Value | Supporting line from the brief |
| --- | --- | --- |
| Product type | Web app with a dashboard, plus a two-page marketing site | "Two surfaces ship in the first release: 1. The studio app: a dashboard for owners and staff (schedule, members, firings, payments overview) and a lighter member view for booking. 2. A marketing site: one landing page and a pricing page" |
| Platform and framework | Next.js App Router, TypeScript, Tailwind CSS. Web only. | "Next.js (App Router), TypeScript and Tailwind CSS are already set up. Nothing else is installed yet." and, under out of scope, "Native mobile apps" |
| Source of truth | The code repository | "The repository is where decisions live. We do not maintain a separate design file today and would rather not start." |
| Team | One design engineer and one full-stack engineer. Claude Code is already in use. | "Two people: one design engineer who does both design and frontend, and one full-stack engineer." and "We build with Claude Code." |
| Budget | Free and open source, one paid subscription under 30 USD a month | "free and open-source tools only, with at most one paid subscription under 30 USD a month" |
| Brand maturity | No brand. Direction has to be set. | "There is no brand yet beyond the name. It should feel like a well-run workshop: warm, practical, a little tactile. It must not look like generic SaaS." |
| Motion and 3D ambition | Functional transitions in the app. One scroll-driven section on the landing page. No 3D. | "In the app: only functional transitions. Nothing decorative." and "one scroll-driven section that shows a piece moving through the stages from wet clay to glazed and fired" |
| Evidence available | Access to six users. No live product, no traffic. | "No dedicated researcher. We can talk to six studio owners we already know." |
| Accessibility | WCAG 2.2 AA | "WCAG 2.2 AA is required. Several customer studios are in the EU." |
| Performance | LCP under 2.5 s on the marketing page | "the marketing page must reach LCP under 2.5 seconds on a mid-range Android phone on 4G" |
| Privacy | Member data stays out of third-party AI and analytics | "member names, contact details and payment status are personal data. They must not be uploaded to third-party AI or analytics services." |
| Deadline | Ten weeks | "First release in ten weeks." |
| Context of use | Shared tablet at a front desk with dirty hands; phones in the evening | "They work at a front desk with wet or dusty hands, often on a shared tablet, and glance at the screen between tasks." and "Book on their phone, mostly in the evening." |

### Assumptions

Each of these was inferred. None is stated in the brief.

- **A1. Claude Code takes the one paid slot.** The brief says the team builds with Claude Code and allows one paid subscription. The catalogue lists Claude Code as paid. The stack therefore adds no other paid tool. Current Claude Code pricing, and whether two people fit under 30 USD a month, was not verified.
- **A2. Light theme only in the first release.** The brief does not mention themes. One theme halves the contrast and screenshot work inside ten weeks. Tokens are semantic, so a dark palette can be added later without touching components.
- **A3. The piece stages are Wet, Leather-hard, Bone dry, Bisque, Glazed, Fired, with "Ready to collect" as a status on a fired piece.** The brief names only "wet clay", "glazed" and "fired". Studios name and count stages differently; confirm in the owner interviews.
- **A4. The privacy rule covers development too.** Claude Code is itself a third-party AI service. The plan treats it as in scope of the rule: agents and browser automation only ever see invented fixture data.
- **A5. No analytics in the first release.** The only analytics entry in the catalogue is a hosted third-party service, and the brief does not ask for analytics.
- **A6. The Tailwind version is unknown.** The brief says Tailwind is "already set up" without a version. Token wiring in section 6 is described without version-specific syntax.
- **A7. The owner interviews are not covered by the member-data rule, but are still handled as personal data.** Notes are anonymised before they are committed or shown to any AI tool.
- **A8. The scroll section sits below the first viewport.** The brief does not place it. Keeping it out of the first viewport is what lets it stay out of the LCP path.

## 2. Path

**Design-Engineer.** The brief makes the repository the source of truth ("The repository is where decisions live. We do not maintain a separate design file today and would rather not start.") and the team is one design engineer and one full-stack engineer who ship code.

No Canvas-First exploration phase is planned. There is no dedicated designer handing off, and direction is set in `DESIGN.md` and checked in the browser.

## 3. The stack

| Stage | Choice | Why it fits this brief | Caveat and how the project handles it |
| --- | --- | --- | --- |
| 1. Research and discovery | **No tool.** Six owner interviews, synthesised by hand into a Markdown file in the repository. | "We can talk to six studio owners we already know." Six sessions is small enough to tag by hand, and there is no live product to measure. | Without a repository tool, synthesis can turn into recollection. Each insight must cite at least three of the six owners by anonymised ID, with the quote. |
| 2. IA, flows and wireframing | **Mermaid** (`mermaid`, open source). Wireframes are built as low-fidelity routes in the Next.js app, not in a drawing tool. | "The repository is where decisions live." Mermaid diagrams are text, sit next to the spec and diff in pull requests. | "Auto-layout gets tangled past roughly 30 nodes." One diagram per flow: member booking, loading a firing, collecting a piece, class scheduling. No whole-app diagram. |
| 3. Visual direction: type | **Fontshare** (`fontshare`, free). Bespoke Slab for display, Archivo for text. | "There is no brand yet beyond the name." Two free families set the direction without spending the paid slot. | "Its popular faces are now common on startup sites. Read the ITF licence before bundling font files." Neither face is one of the three the caveat names. Archivo is listed under SIL OFL. Bespoke Slab is under the ITF Free Font License, which the design engineer must read before the font file is committed. Not verified here. |
| 3. Visual direction: colour | **OKLCH Color Picker** (`oklch-picker`, open source) | "WCAG 2.2 AA is required." Perceptually even lightness steps keep contrast predictable across the neutral scale and the six stage colours. | "A single-colour picker, not a palette manager" and "supply sRGB fallbacks." The palette is small and assembled by hand in `DESIGN.md`. The warning colour was reduced in chroma to stay inside sRGB. |
| 3. Visual direction: icons | **Lucide** (`lucide`, open source) | It is the only icon set in the catalogue and it is free. Staff "glance at the screen between tasks", so icons support labels and never replace them. | "Ubiquity makes it a tell for templated UI" and "no filled variants for active states." A fixed list of permitted icons lives in `DESIGN.md`. Every icon has a text label. The active state is shown with weight and a marker bar, not a filled icon. |
| 3. Visual direction: illustration for the scroll section | **No tool.** The catalogue has no entry for this at the project's budget (see section 4). | The landing page needs six drawings of one piece, from "wet clay to glazed and fired". | Six flat SVG drawings have to be drawn by hand or commissioned. This is an open question in section 5. |
| 4. UI systems and tokens | **DESIGN.md** (`design-md`, open source), with tokens kept as CSS custom properties consumed through the existing Tailwind setup | "We build with Claude Code." The catalogue says of Claude Code: "Without a DESIGN.md and screenshots in the loop it produces competent but generic UI", which the brief rules out ("It must not look like generic SaaS"). | "Agents treat it as guidance rather than a constraint, so you still need linting and visual review." A lint rule fails CI on raw colour and spacing values, and each UI task ends with screenshots compared against `DESIGN.md`. |
| 5. Component foundation | **shadcn/ui** (`shadcn-ui`, open source). Runner-up: Base UI. | "First release in ten weeks" with one person on frontend, and a dashboard that needs dialogs, menus, tables and forms with WCAG 2.2 AA behaviour. Components are copied into the repository, which matches "the repository is where decisions live". | "Unmodified, it is the most recognisable template look on the web. You inherit maintenance of every copied file." Tokens, radius, control height and type are replaced before the first screen is built. Only components on the permitted list in `DESIGN.md` are copied in. The logo-swap check in the stage 5 checklist is the test. |
| 5. Animation library | **Motion** (`motion`, open source), on the landing page only. Runner-up: GSAP. | "one scroll-driven section." Motion covers scroll-linking, and it is open source, which matches "free and open-source tools only". The app uses CSS transitions and needs no library ("only functional transitions"). | "Agents often emit the old framer-motion import and outdated APIs. The full bundle is sizeable unless you use LazyMotion." The agent is told to read the current docs first. Motion is imported only by the scroll section, loaded after first paint, and kept out of the app bundle. |
| 5. Agent design skill | **Impeccable** (`impeccable`, open source). One skill, not two. | "one design engineer who does both design and frontend": nobody else on the team reviews design. Named critique and audit commands give a repeatable review pass. | "Strongest at refining interfaces that already exist" and "opinionated rules can pull against an established brand." It is used for critique and audit after a screen exists, never to set direction. Where it disagrees with `DESIGN.md`, `DESIGN.md` wins. |
| 5. MCP: component | **shadcn/ui MCP server** (part of `shadcn-ui`) | Lets Claude Code install components by name from the registry instead of writing them from memory. | Same caveat as shadcn/ui above. Project-scoped, no token required as far as the catalogue states. Not verified. |
| 5. MCP: design | **None** | "We do not maintain a separate design file today and would rather not start." | Not applicable. |
| 6. QA: browser MCP | **Chrome DevTools MCP** (`chrome-devtools-mcp`, open source). Runner-up: Playwright MCP. | The brief sets a measured target: "LCP under 2.5 seconds on a mid-range Android phone on 4G". This is the catalogue entry that runs performance traces and Lighthouse. | "Chrome only, and it exposes everything in the attached browser profile to the agent. Use a dedicated profile." A dedicated empty Chrome profile, pointed at local development with fixture data only (assumption A4). A throttled lab trace is not a real phone, so the LCP target is also checked by hand on a mid-range Android device before release. |
| 6. QA: accessibility | **axe-core** (`axe-core`, open source), in CI | "WCAG 2.2 AA is required." | "Automated rules catch only a minority of real WCAG failures." A manual keyboard pass and a screen-reader pass are scheduled for every key route. Neither is marked as passed by an agent. |
| 6. Prototyping | **Claude Code** (`claude-code`, paid), already in use | "We build with Claude Code." Keeping what exists. | "Needs a paid plan" and "produces competent but generic UI" without a spec. It takes the single paid slot (A1). `DESIGN.md` and screenshots are part of every UI task. Member data never enters a session (A4). |
| 6. Usability testing | **No tool.** Moderated sessions with the six owners on a tablet. | "We can talk to six studio owners we already know." | Six people who already know the team are a friendly sample. Sessions use task scripts and record completion, not opinions. |
| 7. Standards | **WCAG 2.2** (`wcag-22`), **ARIA Authoring Practices Guide** (`aria-apg`), **10 Usability Heuristics** (`nng-heuristics`) | WCAG 2.2 AA is required by the brief. The product is web only, so APG is the reference for widget keyboard behaviour. With "no dedicated researcher", a heuristic pass is the affordable review method. | WCAG: "passing AA does not guarantee a usable product", so the tablet sessions in stage 6 still run. APG: "prefer native HTML elements whenever they exist." Heuristics: "agreement between evaluators is famously low", so both engineers run the pass separately and merge. |

Agent tooling totals: two MCP servers (component, browser) and one agent design skill. The limit in the skill is three and two.

## 4. Rejected alternatives

### Research and discovery

- **Dovetail:** built for "piles of interview recordings". Six interviews do not need a repository, and "seats get expensive beyond a small team" against a budget with one paid slot already taken.
- **NotebookLM:** closest runner-up. Rejected because its caveat says to "check your organisation's policy before uploading participant PII" and the brief's privacy stance is strict. Usable later with anonymised transcripts.
- **Microsoft Clarity:** there is no live product, it is a third-party analytics service, and it "needs a consent banner in GDPR regions". Reconsider for the marketing site only, after launch.
- **Maze:** runs tests "on Figma files". There is no design file.
- **Synthetic Users:** paid, and the team can talk to real owners.

### IA, flows and wireframing

- **Excalidraw:** runner-up for sketching during interviews. Not adopted because "anything worth keeping gets redrawn" and the design engineer wireframes in code.
- **FigJam, Miro:** both add a canvas outside the repository. Miro's caveat is that "nothing ties a Miro flow to shipped screens".
- **Relume:** "built for marketing sites, not product UI" and leans on "the same hero-features-CTA rhythm". Two marketing pages do not need a sitemap generator.
- **Stitch:** "screens look plausible but ignore your design system", and it is an experiment with "no continuity promise".

### Visual direction and assets

- **Realtime Colors:** one tool per job. It "covers five colour roles only" and Kiln needs status and stage colours.
- **Recraft:** would produce the six stage drawings, but "free-plan generations are public" and the paid slot is taken.
- **Midjourney, Runway, Higgsfield:** paid or credit-based. The brief asks for no video or raster art.
- **Three.js, React Three Fiber, Babylon.js, Spline, Threlte:** the brief asks for no 3D. Spline's caveat, "can wreck LCP on mobile", hits the performance budget directly. Threlte is for Svelte.
- **Paper Shaders, Unicorn Studio:** decorative shader effects. "Nothing decorative" in the app, and full-bleed shaders "cost battery and GPU time" on the phone the LCP target names.
- **Rive, dotLottie:** a second animation runtime for one section. The scroll section is six SVG drawings moved with one library.
- **Codrops:** a technique reference whose demos "chase visual impact, not accessibility or performance budgets". Not needed for one restrained section.

### UI systems and tokens

- **Figma, Penpot, Tokens Studio for Figma:** the team "would rather not start" a design file.
- **Style Dictionary, Design Tokens Format Module:** there is one output target, web CSS. "Configuration is code: custom transforms and formats take engineering time." Revisit if native apps come into scope.
- **Storybook:** "setup cost is high for small projects" and "stories rot unless they are tested in CI". Too much for two people in ten weeks. Reconsider after the first release.
- **tweakcn:** freemium, and "its preset themes are becoming as recognisable as the defaults". The tokens are written by hand in `DESIGN.md`.
- **Awesome DESIGN.md:** "shipping one unchanged clones another company's look", and the brief asks for the opposite.

### Component libraries, motion and agent tooling

- **Base UI:** runner-up foundation. Gives full visual control, but the team writes every style, and "LLMs often write Radix-style props that do not exist". Slower over ten weeks.
- **Radix Primitives:** "release pace slowed"; the catalogue advises evaluating Base UI first.
- **GSAP and GSAP Skills:** runner-up for the scroll section. Free but "not open source", against "free and open-source tools only", and more than one section needs.
- **Anime.js:** "most tutorials and much model knowledge describe v3 syntax that no longer runs", a risk when Claude Code writes the code.
- **Lenis:** "changing how scroll feels is a usability risk" for assistive technology, and AA is required. Native scroll is kept.
- **Magic UI, React Bits:** effects that are "instantly recognisable" and "quickly recognisable when used unchanged". The brief says "nothing decorative" and "must not look like generic SaaS".
- **21st.dev Magic:** "your prompt goes to a third-party service" and it needs a key with limited free use.
- **Figma MCP Server, Framelink MCP for Figma:** no Figma file exists.
- **Frontend Design Skill:** makes the agent choose a palette and type pairing per task. `DESIGN.md` already fixes both, and "results vary between runs".
- **Emil Kowalski's Skills:** "coverage is mostly motion and interaction detail". Motion scope here is small and `DESIGN.md` section 5 specifies it.
- **UI UX Pro Max:** "projects in the same industry converge on the same picks."

### Prototyping, testing and QA

- **Playwright MCP:** runner-up browser server, and the closer choice of the two for clicking through flows. Rejected only because the limit is one browser server and the brief sets a measured LCP target. If screenshots at fixed widths prove awkward with Chrome DevTools MCP, swap the two.
- **v0:** "everything trends toward the default shadcn look" and pricing is credit-based. Claude Code already covers prototyping.
- **Stark:** works "inside Figma".
- **Attention Insight:** paid, and it "cannot predict task success".

### Foundational standards

- **Apple Human Interface Guidelines, Material Design 3:** platform guidelines for native apps, which are out of scope. Material's caveat is that a product "reads as an Android app".
- **Laws of UX, Growth.Design, The Component Gallery:** useful reading, not adopted as project standards. Fewer references are more likely to be used.
- **Mobbin:** "most of the library and all flows need a subscription."

## 5. Open questions

1. **Paid slot.** Does the Claude Code plan count as the one paid subscription, and does it fit under 30 USD a month for two people? If it sits outside the cap, the free slot could go to an illustration tool for the scroll section.
2. **Stage names.** Do the six owners use the stages in assumption A3, and do they track pieces one by one or by shelf?
3. **Who draws the six stage illustrations?** The design engineer by hand, or a commissioned illustrator. The catalogue has no free entry that produces private, licensed vector illustration.
4. **Shared tablet sign-in.** How does a staff member identify themselves on a shared tablet with wet hands? This decides whether the studio app shows a named user or a studio-level session.
5. **Dark theme.** Members book "mostly in the evening". Is a dark theme wanted for the member view after the first release?
6. **Analytics.** Does the marketing site need sign-up conversion measurement at launch? If so, the catalogue has no entry for a self-hosted, cookie-free analytics tool; the need would have to be met outside it.
7. **Time and date format.** Studios are in the EU and elsewhere, and multi-language is out of scope. One fixed format, or per-studio setting?
8. **Tailwind version.** Decides how tokens are mapped into the theme.

## 6. Agent setup (proposed, not applied)

Nothing below has been run. No package was installed, no `.mcp.json` was written, and no configuration was changed. Install commands and server configuration were not checked against each tool's own documentation during this run, so each line points to the catalogue URL instead of giving a command.

### MCP servers

Two servers, both project-scoped in a checked-in `.mcp.json`, with no tokens in Git.

| Server | Purpose | Configuration | Scope and privilege |
| --- | --- | --- | --- |
| shadcn/ui MCP | Install and look up registry components by name | See <https://ui.shadcn.com> | Project scope. Reads the public registry only. |
| Chrome DevTools MCP | Lighthouse, performance traces, console and network inspection | See <https://github.com/ChromeDevTools/chrome-devtools-mcp> | A dedicated Chrome profile with no signed-in sessions. Local development URLs with fixture data only. Never the production app. |

`docs/05-ai-component-libraries-and-mcps.md` in the catalogue repository shows an example `.mcp.json`, and notes that server URLs and package names should be confirmed against current documentation before committing. That confirmation is still to do.

### Agent skill

| Skill | Purpose | Install |
| --- | --- | --- |
| Impeccable | Critique and audit commands for screens that already exist | See <https://impeccable.style> |

If Impeccable creates its own project brief file, that file should point to `DESIGN.md` and not restate it, so there is one source of truth. How it handles this was not verified.

### Libraries

| Library | Where it is used | Install |
| --- | --- | --- |
| shadcn/ui | Studio app and member view | See <https://ui.shadcn.com> |
| Lucide | Icons across both surfaces | See <https://lucide.dev> |
| Motion | The landing page scroll section only | See <https://motion.dev> |
| axe-core | CI accessibility checks on key routes | See <https://www.deque.com/axe/> |
| Bespoke Slab, Archivo | Self-hosted font files, two families | See <https://www.fontshare.com> |

### Repository changes to propose

- Add `DESIGN.md` to the repository root. A draft is in [`DESIGN.md`](DESIGN.md) next to this file.
- Add one line to `CLAUDE.md`: "Read DESIGN.md before any UI work. Install UI from the shadcn registry first. Only build a new component if none fits, and say so."
- Add one line to `CLAUDE.md` for assumption A4: "Use the fixture data only. Never paste, load or screenshot real member names, contact details or payment status."
- Create one token file of CSS custom properties in three tiers (primitive, semantic, component) and map the semantic tier into the Tailwind theme. The file path and syntax depend on the Tailwind version (A6).
- Add a lint rule that fails CI on raw colour, spacing and radius values in components.
- Create a fixtures file of invented studios, members, classes, pieces and firings, including a 200-character name and an empty studio.

### Order of work

1. Weeks 1 to 2: owner interviews, Mermaid flows, state matrices, tokens and `DESIGN.md` agreed.
2. Weeks 2 to 3: copy in and restyle the permitted shadcn/ui components, then run the logo-swap check.
3. Weeks 3 to 8: studio app and member view, with axe-core in CI from the first route.
4. Weeks 7 to 9: marketing pages and the scroll section, with LCP traced on each change.
5. Weeks 9 to 10: tablet sessions with the owners, manual keyboard and screen-reader passes, real-device LCP check.

## 7. Not verified in this run

- Current pricing and plan limits for every tool, including Claude Code.
- The terms of the ITF Free Font License for Bespoke Slab, and whether Bespoke Slab and Archivo ship tabular figures. Family names and licence types were read from the public Fontshare font list; the font files were not inspected.
- Install commands, package names and MCP configuration for every tool.
- Whether Chrome DevTools MCP can take screenshots at set viewport widths. The catalogue entry lists traces, Lighthouse, console and network inspection.
- Whether the shadcn/ui MCP server needs credentials.
- The installed Tailwind version.
- Contrast ratios in `DESIGN.md` were calculated from the OKLCH values with the WCAG formula. They were not measured in a browser.

## 8. Stage checklist

Quality gates copied from the matching guide in `docs/` of the catalogue repository. A gate that cannot apply to this project is kept and marked, so the omission is visible.

### Stage 1: research and discovery (`docs/01-research-and-discovery.md`)

- [ ] Every insight cites at least three real participants or a quantified behavioural signal. With six owners, an insight needs half of them.
- [ ] Synthetic output is labelled and excluded from the evidence base. No synthetic tool is in the stack; this also covers anything Claude Code infers from the notes.
- [ ] Audit findings carry evidence and a human-assigned severity.
- [ ] Participant data handling matches your consent form and your AI vendor's data policy. Notes are anonymised before they are committed (A7).

### Stage 2: IA, flows and wireframing (`docs/02-ia-flows-and-wireframing.md`)

- [ ] Sitemap survived a tree test or an equivalent findability check. Equivalent check: each owner is asked where they would look for six named tasks.
- [ ] Every screen has its state matrix filled in.
- [ ] Wireframes use real content at realistic extremes, from the fixtures file.
- [ ] Flows are stored as text (Mermaid) next to the spec, not only as a board screenshot.

### Stage 3: visual direction and assets (`docs/03-visual-direction-and-assets.md`)

- [ ] A written direction brief with named references and explicit "never like" statements. See `DESIGN.md` section 1.
- [ ] Colour roles defined on OKLCH scales, with contrast verified in both themes. One theme in the first release (A2); verify in a browser, since this run only calculated the ratios.
- [ ] Type scale, pairing and usage rules written down. See `DESIGN.md` section 3.
- [ ] Every shipped asset has a known licence and has been cleaned by hand. Covers both font licences and the six stage drawings.

### Stage 4: UI systems and tokens (`docs/04-ui-systems-and-tokens.md`)

- [ ] Tokens exist in three tiers with a single documented source of truth: the token CSS file.
- [ ] `DESIGN.md` is in the repo root and referenced from `CLAUDE.md` / `AGENTS.md`.
- [ ] CI fails on raw colour and spacing values in components.
- [ ] Figma components use auto layout, bound variables and code-mirroring properties. Not applicable: there is no design file.

### Stage 5: component libraries and MCPs (`docs/05-ai-component-libraries-and-mcps.md`)

- [ ] The agent's instructions name the registry and component library to use first.
- [ ] No component is styled with raw values; all reference semantic tokens.
- [ ] Motion tokens and a reduced-motion path exist. The scroll section's reduced-motion path is the static six-panel sequence.
- [ ] MCP servers are scoped, least-privilege, and documented in the repo.
- [ ] Project addition, from the shadcn/ui caveat: replace the Kiln wordmark with another product's on the schedule screen. If the screen could pass as that product, the restyle is not finished.

### Stage 6: prototyping, testing and QA (`docs/06-prototyping-testing-and-qa.md`)

- [ ] The riskiest flow was tested with at least five real users. Riskiest flow: a staff member loading pieces into a firing on the shared tablet. Five of the six owners.
- [ ] Zero axe violations on key routes, plus a completed manual keyboard and screen-reader pass.
- [ ] Screenshots reviewed at 320, 768, 1024 and 1440px in every supported theme. One theme (A2).
- [ ] Core Web Vitals within budget: LCP < 2.5s, INP < 200ms, CLS < 0.1. LCP is measured on the marketing page with mobile throttling and confirmed on a real mid-range Android phone.
- [ ] CRO changes shipped as experiments with a pre-registered metric. Not applicable before launch: there is no traffic and no analytics (A5).

### Stage 7: foundational UX standards (`docs/07-foundational-ux-standards.md`)

The guide for this stage has no quality-gates section. These checks are taken from its body text.

- [ ] WCAG 2.2 A and AA is the stated baseline, and disputes are settled by quoting the success criterion.
- [ ] Composite widgets follow the ARIA Authoring Practices keyboard model. A native element is used wherever one exists.
- [ ] A heuristic evaluation was run by both engineers independently, each issue logged with a heuristic number and a 0 to 4 severity, then merged.
