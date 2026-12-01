# 05 · AI Component Libraries & MCPs

> **Goal of this stage:** give your coding agent real building blocks and real context, so it composes from your system instead of improvising from memory.

[← 04 · UI Systems & Tokens](04-ui-systems-and-tokens.md) · [Index](../README.md) · Next: [06 · Prototyping, Testing & QA →](06-prototyping-testing-and-qa.md)

## What makes a library "AI-ready"

| Property | Why it matters to an agent |
| --- | --- |
| **You own the source** (copy-in registries) | The agent can read and edit the actual component, not guess at a package API |
| **Machine-readable registry** | Components install by name with dependencies resolved; no hallucinated imports |
| **Stable, documented props** | Fewer invented variants. Newer or fast-changing APIs get hallucinated most |
| **Headless behaviour + your styling** | Accessibility is solved once; the look is entirely yours |
| **`llms.txt` or an MCP server** | Current docs reach the model at task time, not from stale training data |

## Choosing a foundation

| You need | Reach for | Trade-off |
| --- | --- | --- |
| Speed, and a look you will restyle | A copy-in registry on headless primitives (shadcn/ui) | Recognisable unless you change tokens, radius, density and type |
| Full visual control over hard widgets | Headless primitives (Base UI, Radix) | You write every style and own the visual QA |
| Landing-page motion pieces | An animated component registry (Magic UI) | Distinctive effects are overused quickly; use one, not five |
| Custom motion language | An animation library (Motion) with your own primitives | Requires a motion spec: durations, easings, what moves and why |

## Building a private registry

A registry turns your design system into something an agent can install from.

1. Build components on headless primitives, styled only with semantic tokens.
2. Describe each in a registry item: name, files, dependencies, and a one-line usage note.
3. Host the JSON (static hosting is enough) and add the registry to `components.json`.
4. Tell the agent, in `CLAUDE.md` / `DESIGN.md`: *"Install UI from the `@acme` registry first. Only build a new component if none fits, and say so."*

## Motion primitives

Define motion once, as tokens and a handful of wrappers, rather than per component.

```css
:root {
  --duration-fast: 150ms;
  --duration-base: 250ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
}
@media (prefers-reduced-motion: reduce) {
  :root { --duration-fast: 0ms; --duration-base: 0ms; }
}
```

- Animate `transform` and `opacity` only. Layout properties cause jank.
- Motion must explain something: where an element came from, what changed, what is related.
- One orchestrated moment per view beats ten independent wiggles.
- Every animated component ships with a reduced-motion path. Test it.

## MCP servers: a context strategy

MCP (Model Context Protocol) servers let an agent *look things up* instead of guessing. Three kinds matter for UI work:

| Kind | What the agent gains | Example use |
| --- | --- | --- |
| **Design MCP** (Figma, Penpot) | Frame structure, variables, component mappings | "Implement this frame using our components" |
| **Component MCP** (shadcn, Storybook, registries) | Real component names, props, stories | "Which of our components fits this? Show its props" |
| **Browser MCP** (Playwright, Chrome DevTools) | Rendered output, console, performance | "Screenshot at 375px and compare with the frame" |

The loop that produces faithful UI: **design MCP in → component MCP to compose → browser MCP to verify → fix → repeat.**

### Setup hygiene

1. **Install few, scope tightly.** Every server adds tool descriptions to the context window. Three well-chosen servers beat twelve.
2. **Project-scope shared servers** in a checked-in `.mcp.json`; keep personal tokens in your user config or environment, never in Git.
3. **Least privilege.** Read-only design access where possible. Browser servers get a dedicated profile with no logged-in sessions.
4. **Treat fetched content as untrusted.** Design files, web pages and issue text can contain instructions aimed at the model. Review diffs before merging.
5. **Prefer first-party servers** for anything touching private files; vet community servers like any other dependency.

```jsonc
// .mcp.json — a minimal Design-Engineer setup
{
  "mcpServers": {
    "figma": { "type": "http", "url": "https://mcp.figma.com/mcp" },
    "shadcn": { "command": "npx", "args": ["shadcn@latest", "mcp"] },
    "playwright": { "command": "npx", "args": ["@playwright/mcp@latest"] }
  }
}
```

Server URLs and package names change; confirm against each project's current documentation (linked below) before committing a config.

## Quality gates before leaving this stage

- [ ] The agent's instructions name the registry and component library to use first.
- [ ] No component is styled with raw values; all reference semantic tokens.
- [ ] Motion tokens and a reduced-motion path exist.
- [ ] MCP servers are scoped, least-privilege, and documented in the repo.

## Resources

<!-- AUTO-GENERATED:START -->
<!-- Generated by scripts/sync_and_build.py from data/resources.json. Edit the data, not this table. -->

**8 resources** · 5 with MCP support · last synced 2026-12-01

| Resource | Category | Pricing | MCP | Stars | Best for | Watch out for | Verified |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Magic UI](https://magicui.design) | Animated Components | open-source · MIT | ✅ | [★ 23.8k](https://github.com/magicuidesign/magicui) | Drop-in animated landing-page pieces (marquees, bento grids, animated beams) installed through the shadcn CLI or its own MCP server. | The effects are instantly recognisable and easy to overuse. Verify prefers-reduced-motion handling yourself, and note that paid templates are sold separately. | 2026-12-01 |
| [Motion](https://motion.dev) | Animation Library | open-source · MIT | — | [★ 35.9k](https://github.com/motiondivision/motion) | Production animation for React, Vue and vanilla JS (layout transitions, gestures, scroll-linking) with an API LLMs know well from Framer Motion. | Agents often emit the old framer-motion import and outdated APIs. The full bundle is sizeable unless you use LazyMotion, and some examples are paywalled. | 2026-12-01 |
| [shadcn/ui](https://ui.shadcn.com) | Component Registry | open-source · MIT | ✅ | [★ 129.6k](https://github.com/shadcn-ui/ui) | Copy-in React components you own and edit, plus a registry format and MCP server that let agents install and compose components correctly. | Unmodified, it is the most recognisable template look on the web. You inherit maintenance of every copied file, with no upgrade path but diffs. | 2026-12-01 |
| [Base UI](https://base-ui.com) | Headless Primitives | open-source · MIT | — | [★ 11.5k](https://github.com/mui/base-ui) | Actively developed headless React components from Radix, Floating UI and MUI alumni. A current foundation for building a custom design system. | A younger API with fewer community examples, so LLMs often write Radix-style props that do not exist. Feed your agent the docs before it writes code. | 2026-12-01 |
| [Radix Primitives](https://www.radix-ui.com) | Headless Primitives | open-source · MIT | — | [★ 19.7k](https://github.com/radix-ui/primitives) | Unstyled, accessible behaviour for hard widgets (dialogs, menus, popovers) when you want full visual control without re-solving focus management. | Release pace slowed after the WorkOS acquisition and several long-standing issues remain open. Evaluate Base UI before starting a new system on it. | 2026-12-01 |
| [21st.dev Magic](https://21st.dev) | MCP Server | freemium · ISC | ✅ | [★ 6.7k](https://github.com/21st-dev/magic-mcp) | Generating a UI component from a prompt inside your IDE, grounded in a community registry of shadcn-style components rather than model memory. | Needs an API key with limited free generations. Output quality tracks whatever the community published, and your prompt goes to a third-party service. | 2026-12-01 |
| [Figma MCP Server](https://developers.figma.com/docs/figma-mcp-server/) | MCP Server | freemium | ✅ | [★ 2.2k](https://github.com/figma/mcp-server-guide) | Giving a coding agent real design context (frame structure, variables, Code Connect mappings) instead of a screenshot, for faithful design-to-code. | Rate limits are tight on free and View seats, and results depend on file hygiene: unnamed layers and detached styles produce equally messy code. | 2026-12-01 |
| [Framelink MCP for Figma](https://www.framelink.ai) | MCP Server | open-source · MIT | ✅ | [★ 16.4k](https://github.com/GLips/Figma-Context-MCP) | A free community Figma MCP that trims API responses down to layout and style essentials and works on any Figma plan through a personal access token. | Read-only and unofficial. It skips Code Connect context, and a personal access token exposes every file your account can open. | 2026-12-01 |
<!-- AUTO-GENERATED:END -->
