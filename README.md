# AI-Augmented UI/UX Design: The Living Resource

**A curated, self-updating field guide to the tools, libraries, MCP servers and standards that matter when you design with AI in the loop.**

Every entry carries an honest *best for* and an honest *watch out for*. Links, star counts and archive status are re-checked every week by automation, and new candidates are researched twice a month and proposed by pull request.

```text
 RESEARCH ──▶ STRUCTURE ──▶ DIRECTION ──▶ SYSTEM ──▶ COMPONENTS ──▶ PROTOTYPE & QA
    01            02            03           04           05              06
 └──────────────── 07 · foundational standards underpin every stage ──────────────┘
 └──────────────── 08 · prompts and DESIGN.md templates drive every stage ────────┘
```

## Start here

| If you want to… | Go to |
| --- | --- |
| Have an agent choose a stack from your brief | [The design-stack skill](https://abd-rahmane.github.io/ai-uiux-design-resources/) |
| Browse and filter the catalogue, and check on the automation | [The catalogue page](https://abd-rahmane.github.io/ai-uiux-design-resources/catalogue.html) |
| Pick a complete toolchain today | [Recommended stacks](#recommended-stacks) |
| Stop generated UI looking generic | [The 5 Anti-AI-Slop rules](docs/08-prompts-and-design-md-templates.md#the-5-anti-ai-slop-rules) |
| Copy a `DESIGN.md` into your repo | [DESIGN.md starter](docs/08-prompts-and-design-md-templates.md#designmd-starter) |
| Connect Figma, components and a browser to your agent | [MCP context strategy](docs/05-ai-component-libraries-and-mcps.md#mcp-servers-a-context-strategy) |
| Run an accessibility audit that means something | [Automated WCAG 2.2 audit](docs/06-prototyping-testing-and-qa.md#automated-wcag-22-audit) |
| Browse every resource | [Full index](#full-index) |
| Suggest a tool | [Contributing](#contributing) |

## The guides

| # | Guide | What you will find |
| --- | --- | --- |
| 01 | [Research & Discovery](docs/01-research-and-discovery.md) | Synthetic user testing as rehearsal, automated heuristic audits, traceable insight synthesis |
| 02 | [IA, Flows & Wireframing](docs/02-ia-flows-and-wireframing.md) | Prompt-driven sitemaps, edge-case state mapping, rapid wireframing |
| 03 | [Visual Direction & Assets](docs/03-visual-direction-and-assets.md) | Moodboarding, SVG / 3D / illustration generation, colour and typography systems |
| 04 | [UI Systems & Tokens](docs/04-ui-systems-and-tokens.md) | Token-first architecture, `DESIGN.md` specs, Figma structure and AI workflows |
| 05 | [AI Component Libraries & MCPs](docs/05-ai-component-libraries-and-mcps.md) | AI-ready registries, motion primitives, design / component / browser MCP servers |
| 06 | [Prototyping, Testing & QA](docs/06-prototyping-testing-and-qa.md) | Code-backed prototypes, predictive attention, WCAG 2.2 and CRO audits |
| 07 | [Foundational UX Standards](docs/07-foundational-ux-standards.md) | UX psychology laws, usability heuristics, Apple HIG, Material Design, pattern galleries |
| 08 | [Prompts & DESIGN.md Templates](docs/08-prompts-and-design-md-templates.md) | Copy-paste prompts, the 5 Anti-AI-Slop rules, a reusable `DESIGN.md` |
| 09 | [Using the design-stack skill](docs/09-using-the-design-stack-skill.md) | Let an agent choose the stack from your brief; includes a full worked example |

## Recommended stacks

Two end-to-end paths. They share the same foundations (stage 07) and the same quality gates; they differ in where the source of truth lives.

### Canvas-First

**For:** product designers and teams whose source of truth is the design file, handing off to engineers.
**Trade-off:** fastest visual exploration and stakeholder review; fidelity depends on disciplined file structure and a real handoff step.

| Stage | Use | Why |
| --- | --- | --- |
| Research | Dovetail + Maze, NotebookLM for cited synthesis | Repository, unmoderated tests and traceable answers |
| Structure | FigJam for flows, Relume or Stitch for first wireframes | Flows live beside the screens they describe |
| Direction | Midjourney for moodboards, Recraft for vectors, Realtime Colors + OKLCH picker | Explore wide, then lock palette and type on a real layout |
| System | Figma variables + Tokens Studio → Style Dictionary | One token source that reaches both canvas and code |
| Components | Figma library mapped to code with Code Connect, served by the Figma MCP Server | Engineers' agents receive real components, not screenshots |
| Prototype & QA | Figma prototypes, v0 for interactive checks, Stark in-file, Attention Insight for hierarchy | Catch contrast and hierarchy problems before handoff |

### Design-Engineer

**For:** designers who ship code and engineers who own the interface; the repository is the source of truth.
**Trade-off:** what you review is what ships, with real data and real accessibility; needs tokens, a registry and a `DESIGN.md` before the first prompt pays off.

| Stage | Use | Why |
| --- | --- | --- |
| Research | Microsoft Clarity on the live product, NotebookLM for synthesis | Behavioural evidence from real sessions |
| Structure | Mermaid flows and state diagrams in the repo, Excalidraw for sketches | Structure is reviewed in pull requests and stays in sync |
| Direction | OKLCH picker, Fontshare, Lucide, Recraft for custom vectors | Decisions land directly as tokens and assets |
| System | DTCG tokens → Style Dictionary → Tailwind theme, `DESIGN.md`, tweakcn for theming, Storybook as inventory | Agents read the same spec people do |
| Components | shadcn/ui registry on Base UI or Radix, Motion for animation, shadcn + Storybook MCP | The agent composes from components you own |
| Prototype & QA | Claude Code + Playwright MCP + Chrome DevTools MCP, axe-core in CI | Build, screenshot, measure and fix in one loop |

Most teams end up hybrid: Canvas-First for exploration, Design-Engineer once a direction is chosen.

## Resource index

Generated from [`data/resources.json`](data/resources.json). Do not edit the tables by hand.

<!-- AUTO-GENERATED:START -->
<!-- Generated by scripts/sync_and_build.py from data/resources.json. Edit the data, not this table. -->

### At a glance

| # | Stage | Guide | Resources | MCP-ready | Open source |
| --- | --- | --- | --- | --- | --- |
| 1 | **Research & Discovery** | [docs/01-research-and-discovery.md](docs/01-research-and-discovery.md) | 5 | 2 | 0 |
| 2 | **IA, Flows & Wireframing** | [docs/02-ia-flows-and-wireframing.md](docs/02-ia-flows-and-wireframing.md) | 6 | 3 | 2 |
| 3 | **Visual Direction & Assets** | [docs/03-visual-direction-and-assets.md](docs/03-visual-direction-and-assets.md) | 18 | 1 | 8 |
| 4 | **UI Systems & Tokens** | [docs/04-ui-systems-and-tokens.md](docs/04-ui-systems-and-tokens.md) | 9 | 3 | 5 |
| 5 | **AI Component Libraries & MCPs** | [docs/05-ai-component-libraries-and-mcps.md](docs/05-ai-component-libraries-and-mcps.md) | 17 | 5 | 12 |
| 6 | **Prototyping, Testing & QA** | [docs/06-prototyping-testing-and-qa.md](docs/06-prototyping-testing-and-qa.md) | 8 | 3 | 4 |
| 7 | **Foundational UX Standards** | [docs/07-foundational-ux-standards.md](docs/07-foundational-ux-standards.md) | 9 | 0 | 0 |
| | **Total** | | **72** | **17** | **31** |

_Last synced 2026-12-02. Stars and link health refresh every Monday._

### Full index

#### 1 · Research & Discovery

| Resource | Category | Pricing | MCP | Stars | Best for |
| --- | --- | --- | --- | --- | --- |
| [Microsoft Clarity](https://clarity.microsoft.com) | Behavior Analytics | free | ✅ | [★ 2.8k](https://github.com/microsoft/clarity) | Free session replays and click/scroll heatmaps with AI session summaries: the cheapest way to see where real users stall, rage-click or abandon. |
| [NotebookLM](https://notebooklm.google.com) | Insight Synthesis | freemium | — | — | Source-grounded synthesis: load transcripts, survey exports and reports, then ask questions that come back with citations to the exact passage. |
| [Dovetail](https://dovetail.com) | Research Repository | freemium | ✅ | — | Turning piles of interview recordings into tagged themes and a searchable repository that PMs and designers can query in plain language. |
| [Synthetic Users](https://www.syntheticusers.com) | Synthetic User Testing | paid | — | — | Stress-testing an interview guide or value proposition against LLM-simulated personas before spending recruiting budget on real participants. |
| [Maze](https://maze.co) | Unmoderated Testing | freemium | — | — | Running unmoderated prototype and tree tests on Figma files, with AI follow-up questions and summarised results back within hours. |

#### 2 · IA, Flows & Wireframing

| Resource | Category | Pricing | MCP | Stars | Best for |
| --- | --- | --- | --- | --- | --- |
| [FigJam](https://www.figma.com/figjam/) | Diagramming & Workshops | freemium | ✅ | — | Prompt-generated flowcharts, sitemaps and workshop boards that live next to the design files they describe, so flows and screens stay linked. |
| [Miro](https://miro.com) | Diagramming & Workshops | freemium | ✅ | [★ 174](https://github.com/miroapp/miro-ai) | Large cross-functional mapping sessions (journey maps, service blueprints, affinity clustering) where non-designers need to contribute directly. |
| [Mermaid](https://mermaid.js.org) | Diagrams as Code | open-source | — | [★ 91.3k](https://github.com/mermaid-js/mermaid) | Text-based flow, sequence and state diagrams that LLMs write reliably and that diff cleanly in pull requests alongside the spec. |
| [Excalidraw](https://excalidraw.com) | Low-Fidelity Wireframing | open-source | — | [★ 136.7k](https://github.com/excalidraw/excalidraw) | Deliberately rough wireframes and flow sketches that keep reviewers arguing about structure instead of pixels. Text-to-diagram handles first drafts. |
| [Stitch](https://stitch.withgoogle.com) | Prompt-to-UI Generator | free | ✅ | — | Fast divergent exploration: a prompt or sketch becomes several multi-screen UI directions you can export to Figma or front-end code. |
| [Relume](https://www.relume.io) | Sitemap & Wireframe Generator | freemium | — | — | Going from a one-paragraph brief to a marketing-site sitemap and section-level wireframes in minutes, exportable to Figma and Webflow. |

#### 3 · Visual Direction & Assets

| Resource | Category | Pricing | MCP | Stars | Best for |
| --- | --- | --- | --- | --- | --- |
| [Babylon.js](https://www.babylonjs.com) | 3D & Interactive | open-source | — | [★ 26.6k](https://github.com/BabylonJS/Babylon.js) | A full 3D engine with physics, a GUI layer, a scene inspector and a browser playground built in, suited to product configurators and app-like 3D where Three.js would need many add-ons. |
| [React Three Fiber](https://r3f.docs.pmnd.rs) | 3D & Interactive | open-source | — | [★ 34.1k](https://github.com/pmndrs/react-three-fiber) | Building Three.js scenes as React components with state and hooks, alongside the drei helpers for controls, loaders and staging. The practical route to 3D inside a React or Next.js app. |
| [Spline](https://spline.design) | 3D & Interactive | freemium | — | — | Browser-based interactive 3D scenes for hero sections and product moments, with web embeds and React export that need no 3D pipeline. |
| [Three.js](https://threejs.org) | 3D & Interactive | open-source | — | [★ 120.0k](https://github.com/mrdoob/three.js) | The standard WebGL and WebGPU library for custom 3D on the web: product viewers, shader backgrounds and interactive scenes, with the largest pool of examples for agents to draw on. |
| [Threlte](https://threlte.xyz) | 3D & Interactive | open-source | — | [★ 3.4k](https://github.com/threlte/threlte) | Declarative Three.js scenes as Svelte components, with helper packages for controls, physics and glTF loading. The equivalent of React Three Fiber for Svelte and SvelteKit projects. |
| [OKLCH Color Picker](https://oklch.com) | Color Systems | open-source | — | [★ 2.0k](https://github.com/evilmartians/oklch-picker) | Building perceptually even colour scales and checking P3 gamut limits, so lightness steps look uniform and contrast stays predictable. |
| [Realtime Colors](https://www.realtimecolors.com) | Color Systems | free | — | — | Judging a palette and type pairing on a realistic page layout instead of isolated swatches, then exporting CSS variables or a Tailwind config. |
| [Lucide](https://lucide.dev) | Icons | open-source | — | [★ 26.2k](https://github.com/lucide-icons/lucide) | A consistent 24px stroke icon set with tree-shakeable packages for every major framework. It is the icon vocabulary LLMs already know. |
| [Midjourney](https://www.midjourney.com) | Image Generation | paid | — | — | Moodboards and art-direction exploration. Style references and personalisation hold a consistent aesthetic across dozens of images. |
| [dotLottie](https://lottiefiles.com/dotlottie) | Interactive Animation | open-source | — | [★ 967](https://github.com/LottieFiles/dotlottie-web) | Shipping After Effects and Lottie animations in a compressed single-file format with theming and simple state machines, played by a small WebAssembly runtime on web and mobile. |
| [Rive](https://rive.app) | Interactive Animation | freemium | — | [★ 1.0k](https://github.com/rive-app/rive-wasm) | Interactive vector animation driven by state machines, for icons, illustrations and loaders that respond to input, with small files and runtimes for web, iOS, Android and Flutter. |
| [Paper Shaders](https://shaders.paper.design) | Shaders & Effects | open-source | — | [★ 4.1k](https://github.com/paper-design/shaders) | Ready-made canvas shaders (mesh gradients, grain, dithering, liquid metal) as React components or plain JS with no dependencies, for atmospheric backgrounds without writing GLSL. |
| [Unicorn Studio](https://www.unicorn.studio) | Shaders & Effects | freemium | — | — | A no-code editor for layered WebGL effects and interactive hero scenes that exports an embed for Webflow, Framer or plain HTML, so designers ship shader work without a developer. |
| [Codrops](https://tympanus.net/codrops/) | Tutorials & Demos | free | — | — | A long-running source of WebGL, GSAP and Three.js tutorials and demos with source code, useful for seeing how a specific award-style effect is actually built. |
| [Fontshare](https://www.fontshare.com) | Typography | free | — | — | Free, commercially usable display and text families (Satoshi, Clash, General Sans) that get a project out of the Inter and Roboto default. |
| [Recraft](https://www.recraft.ai) | Vector & Illustration Generation | freemium | — | — | Generating real, editable SVG icons and illustrations in a locked brand style. One of the few generators that outputs true vectors. |
| [Higgsfield](https://higgsfield.ai) | Video Generation | paid | ✅ | [★ 2.1k](https://github.com/higgsfield-ai/skills) | Short cinematic product and brand clips with preset camera moves, with several video and image models behind one account that an agent can drive through its MCP server and skills. |
| [Runway](https://runwayml.com) | Video Generation | freemium | — | — | Generating and then editing video in one place (image-to-video, restyling, a timeline editor) for hero loops and product films that need revisions rather than one-shot clips. |

#### 4 · UI Systems & Tokens

| Resource | Category | Pricing | MCP | Stars | Best for |
| --- | --- | --- | --- | --- | --- |
| [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md) | Agent Design Spec | open-source | — | [★ 130.2k](https://github.com/VoltAgent/awesome-design-md) | Ready-made DESIGN.md files reverse-engineered from well-known product sites. Useful as worked examples of the format or as a starting point to adapt. |
| [DESIGN.md](https://github.com/google-labs-code/design.md) | Agent Design Spec | open-source | — | [★ 29.3k](https://github.com/google-labs-code/design.md) | A plain-text format pairing exact token values with the reasoning behind them, so coding agents apply your system instead of their defaults. |
| [Storybook](https://storybook.js.org) | Component Workshop | open-source | ✅ | [★ 91.8k](https://github.com/storybookjs/storybook) | The living inventory of coded components and their states. Its MCP addon lets agents look up real props and stories instead of inventing an API. |
| [Style Dictionary](https://styledictionary.com) | Design Tokens | open-source | — | [★ 4.9k](https://github.com/style-dictionary/style-dictionary) | Compiling one token source into CSS variables, Tailwind themes, iOS and Android outputs in CI. The de facto build step for DTCG tokens. |
| [Tokens Studio for Figma](https://tokens.studio) | Design Tokens | freemium | — | [★ 1.6k](https://github.com/tokens-studio/figma-plugin) | Managing tokens as JSON inside Figma with Git sync, so the same token file drives both Figma styles and code through Style Dictionary. |
| [Figma](https://www.figma.com) | Design Tool | freemium | ✅ | — | The shared canvas most teams already use. Variables, auto layout, Dev Mode and Make give tokens and components one home designers and engineers both read. |
| [Penpot](https://penpot.app) | Design Tool | open-source | ✅ | [★ 63.0k](https://github.com/penpot/penpot) | Open-source, self-hostable design tool where layouts are real CSS flex and grid and tokens are native, so design decisions map directly to code. |
| [Design Tokens Format Module](https://www.designtokens.org) | Specification | free | — | [★ 2.2k](https://github.com/design-tokens/community-group) | The vendor-neutral JSON format for tokens. Adopting its $value and $type shape keeps tokens portable across Figma, Penpot, Tokens Studio and build tools. |
| [tweakcn](https://tweakcn.com) | Theme Editor | freemium | — | [★ 10.6k](https://github.com/jnsahaj/tweakcn) | Visually editing a shadcn/ui theme (colour, radius, shadow, type) and exporting Tailwind v4 CSS variables. The fastest fix for default-looking shadcn. |

#### 5 · AI Component Libraries & MCPs

| Resource | Category | Pricing | MCP | Stars | Best for |
| --- | --- | --- | --- | --- | --- |
| [Emil Kowalski's Skills](https://aiforui.dev/skills) | Agent Design Skill | open-source | — | [★ 61.8k](https://github.com/emilkowalski/skills) | Agent skills that encode a design engineer's rules for animation and interaction polish, such as easing choice, duration and when not to animate, with a review command. |
| [Frontend Design Skill](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design) | Agent Design Skill | open-source | — | [★ 48.9k](https://github.com/anthropics/claude-plugins-official) | Anthropic's official Claude Code plugin that makes the agent commit to a palette, type pairing and layout plan, and critique that plan, before it writes interface code. |
| [GSAP Skills](https://github.com/greensock/gsap-skills) | Agent Design Skill | free | — | [★ 19.4k](https://github.com/greensock/gsap-skills) | Official skills that teach coding agents current GSAP usage (timelines, ScrollTrigger, plugin registration, React cleanup), removing the commonest mistakes in generated animation code. |
| [Impeccable](https://impeccable.style) | Agent Design Skill | open-source | — | [★ 120.1k](https://github.com/pbakaus/impeccable) | Named design commands for coding agents (critique, audit, polish, bolder) plus a project brief file, so you can steer and review generated UI with a shared vocabulary. |
| [UI UX Pro Max](https://www.uupm.cc) | Agent Design Skill | open-source | — | [★ 156.8k](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | A searchable database of UI styles, palettes, font pairings and per-industry rules that an agent queries to pick a design system before it writes any code. |
| [Magic UI](https://magicui.design) | Animated Components | open-source | ✅ | [★ 23.8k](https://github.com/magicuidesign/magicui) | Drop-in animated landing-page pieces (marquees, bento grids, animated beams) installed through the shadcn CLI or its own MCP server. |
| [React Bits](https://reactbits.dev) | Animated Components | free | — | [★ 53.2k](https://github.com/DavidHDev/react-bits) | A large library of animated React pieces (text effects, backgrounds, cursors) that copy into your project in JavaScript or TypeScript, with CSS or Tailwind variants. |
| [Anime.js](https://animejs.com) | Animation Library | open-source | — | [★ 75.3k](https://github.com/juliangarnier/anime) | A small modular animation engine for DOM, SVG and JS objects with timelines, staggering, scroll and drag utilities. A lighter, MIT-licensed alternative to GSAP. |
| [GSAP](https://gsap.com) | Animation Library | free | — | [★ 31.6k](https://github.com/greensock/GSAP) | Timeline-sequenced and scroll-driven animation (ScrollTrigger, SplitText, MorphSVG) for marketing and storytelling pages. Every plugin has been free since the Webflow acquisition. |
| [Motion](https://motion.dev) | Animation Library | open-source | — | [★ 36.0k](https://github.com/motiondivision/motion) | Production animation for React, Vue and vanilla JS (layout transitions, gestures, scroll-linking) with an API LLMs know well from Framer Motion. |
| [shadcn/ui](https://ui.shadcn.com) | Component Registry | open-source | ✅ | [★ 129.7k](https://github.com/shadcn-ui/ui) | Copy-in React components you own and edit, plus a registry format and MCP server that let agents install and compose components correctly. |
| [Base UI](https://base-ui.com) | Headless Primitives | open-source | — | [★ 11.5k](https://github.com/mui/base-ui) | Actively developed headless React components from Radix, Floating UI and MUI alumni. A current foundation for building a custom design system. |
| [Radix Primitives](https://www.radix-ui.com) | Headless Primitives | open-source | — | [★ 19.7k](https://github.com/radix-ui/primitives) | Unstyled, accessible behaviour for hard widgets (dialogs, menus, popovers) when you want full visual control without re-solving focus management. |
| [21st.dev Magic](https://21st.dev) | MCP Server | freemium | ✅ | [★ 6.7k](https://github.com/21st-dev/magic-mcp) | Generating a UI component from a prompt inside your IDE, grounded in a community registry of shadcn-style components rather than model memory. |
| [Figma MCP Server](https://developers.figma.com/docs/figma-mcp-server/) | MCP Server | freemium | ✅ | [★ 2.3k](https://github.com/figma/mcp-server-guide) | Giving a coding agent real design context (frame structure, variables, Code Connect mappings) instead of a screenshot, for faithful design-to-code. |
| [Framelink MCP for Figma](https://www.framelink.ai) | MCP Server | open-source | ✅ | [★ 16.4k](https://github.com/GLips/Figma-Context-MCP) | A free community Figma MCP that trims API responses down to layout and style essentials and works on any Figma plan through a personal access token. |
| [Lenis](https://lenis.dev) | Smooth Scroll | open-source | — | [★ 17.6k](https://github.com/darkroomengineering/lenis) | Smooth scrolling that keeps the native scroll position, so position sticky, anchor links and scroll-linked animation keep working. A common base under GSAP ScrollTrigger pages. |

#### 6 · Prototyping, Testing & QA

| Resource | Category | Pricing | MCP | Stars | Best for |
| --- | --- | --- | --- | --- | --- |
| [axe-core](https://www.deque.com/axe/) | Accessibility Testing | open-source | — | [★ 7.9k](https://github.com/dequelabs/axe-core) | The rules engine behind most accessibility tooling. Run it in CI through Playwright or Storybook to block WCAG 2.2 A and AA regressions with few false positives. |
| [Stark](https://www.getstark.co) | Accessibility Testing | freemium | — | — | Catching contrast, touch-target and focus-order problems inside Figma before handoff, with vision simulations that designers actually run. |
| [Claude Code](https://www.anthropic.com/claude-code) | Agentic Coding | paid | ✅ | [★ 157.8k](https://github.com/anthropics/claude-code) | Code-backed prototyping in your real repository: it reads your components and tokens, connects MCP servers, and checks its own work in a browser. |
| [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) | MCP Server | open-source | ✅ | [★ 60.1k](https://github.com/ChromeDevTools/chrome-devtools-mcp) | Agent-run performance traces, Lighthouse audits, console and network inspection in live Chrome, closing the loop between generated UI and measured quality. |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | MCP Server | open-source | ✅ | [★ 40.4k](https://github.com/microsoft/playwright-mcp) | Letting an agent drive a real browser through the accessibility tree to click through flows, fill forms and screenshot states at set breakpoints. |
| [Attention Insight](https://attentioninsight.com) | Predictive Attention | paid | — | — | Predictive attention heatmaps on static mockups, to compare which layout variant makes the primary CTA most visually salient before any traffic. |
| [Orkas](https://orkas.ai/use/ui-design/) | Prompt-to-App Prototyping | open-source | — | [repo](https://github.com/Orkas-AI/Orkas) | Reviewing how a brief or screenshot turns into responsive HTML and explicit loading, empty, error and permission states before an engineer implements the feature. |
| [v0](https://v0.app) | Prompt-to-App Prototyping | freemium | — | — | Turning a prompt, screenshot or Figma frame into a running Next.js and shadcn/ui prototype you can deploy and share by URL in minutes. |

#### 7 · Foundational UX Standards

| Resource | Category | Pricing | MCP | Stars | Best for |
| --- | --- | --- | --- | --- | --- |
| [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/) | Accessibility Patterns | free | — | [★ 1.4k](https://github.com/w3c/aria-practices) | Reference keyboard interaction and ARIA roles for composite widgets like tabs, comboboxes and tree views. The spec to check generated components against. |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Accessibility Standard | free | — | [★ 1.5k](https://github.com/w3c/wcag) | The normative success criteria that accessibility laws and procurement rules reference. The source to quote when an audit finding is disputed. |
| [Mobbin](https://mobbin.com) | Pattern Gallery | freemium | — | — | Searching a large library of real shipped app screens and full flows by pattern, to see how mature products solved onboarding or paywalls. |
| [The Component Gallery](https://component.gallery) | Pattern Gallery | free | — | — | Comparing how dozens of public design systems name, structure and document the same component before you design your own. |
| [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) | Platform Guidelines | free | — | — | Authoritative conventions for iOS, iPadOS, macOS, watchOS and visionOS, including Liquid Glass. Required reading before App Store review. |
| [Material Design 3](https://m3.material.io) | Platform Guidelines | free | — | — | A complete open design system with tokenised colour roles, dynamic colour and the M3 Expressive motion guidance. The native baseline on Android. |
| [10 Usability Heuristics (NN/g)](https://www.nngroup.com/articles/ten-usability-heuristics/) | Usability Heuristics | free | — | — | The standard rubric for heuristic evaluation, structured enough to drive an LLM audit that returns findings mapped to a named heuristic. |
| [Growth.Design Case Studies](https://growth.design) | UX Psychology | free | — | — | Comic-style teardowns of real product flows that tie each friction point to a named psychology principle. Good fuel for onboarding and CRO critique. |
| [Laws of UX](https://lawsofux.com) | UX Psychology | free | — | — | A quick illustrated reference to Fitts's, Hick's, Jakob's and other laws. Handy shared vocabulary for prompts and design critiques. |
<!-- AUTO-GENERATED:END -->

**Legend:** ✅ a first-party or officially endorsed MCP server exists · ★ GitHub stars at last sync · `deprecated` kept for reference, not recommended · ⚠️ link failed its last health check.

## How this repository stays current

| Automation | Schedule | What it does |
| --- | --- | --- |
| [`sync-metadata.yml`](.github/workflows/sync-metadata.yml) | Mondays 06:00 UTC | Validates the data, checks every link, refreshes stars and archive status, regenerates tables, opens a PR |
| [`claude-auto-curate.yml`](.github/workflows/claude-auto-curate.yml) | 1st and 15th, 08:00 UTC | Claude researches new tools, applies the quality bar in [`CLAUDE.md`](CLAUDE.md), opens a PR explaining each addition |
| `@claude` in an issue comment | On demand | A maintainer asks Claude to evaluate and add a submitted resource |

Nothing is merged automatically. Every change arrives as a pull request for a human to review.

```text
data/resources.json          single source of truth
schema/resource.schema.json  required fields and allowed values
scripts/sync_and_build.py    validate → health-check → regenerate (Python 3, no dependencies)
docs/                        eight guides; tables are generated, methodology is hand-written
web/                         static page: filterable catalogue + workflow status and controls
```

The web page is published to GitHub Pages by [`deploy-pages.yml`](.github/workflows/deploy-pages.yml) whenever `web/` or the data changes on `main`. Preview it locally with `python3 -m http.server` from the repository root, then open `http://localhost:8000/web/`.

Run it locally:

```bash
python3 scripts/sync_and_build.py             # full sync: links, GitHub stars, tables
python3 scripts/sync_and_build.py --offline   # validate and rebuild tables without network
python3 scripts/sync_and_build.py --check     # exit 1 if generated files are out of date
```

## Let an agent choose the stack for a project

This repository is also a Claude Code plugin. Its `design-stack` skill reads a project brief or PRD, queries this catalogue, and proposes a stack with the reason and the caveat for every choice. It then drafts `docs/design-stack.md` and a `DESIGN.md` for that project.

Install it once, inside Claude Code:

```text
/plugin install design-stack --marketplace Abd-Rahmane/ai-uiux-design-resources
```

On Claude Code versions before 2.1.275, use two steps instead:

```text
/plugin marketplace add Abd-Rahmane/ai-uiux-design-resources
/plugin install design-stack@uiux-field-guide
```

Then, in any project:

```text
/design-stack:design-stack docs/PRD.md
```

or simply ask: *"Read the brief in docs/PRD.md and set up the design stack."* The skill shows its choices and waits for approval before writing files, and it proposes MCP servers and installs without applying them. Its rules live in [`skills/design-stack/SKILL.md`](skills/design-stack/SKILL.md).

Start from a template: [`templates/BRIEF.template.md`](templates/BRIEF.template.md) for a one-page brief, or [`templates/PRD.template.md`](templates/PRD.template.md) for a fuller PRD. The [usage guide](docs/09-using-the-design-stack-skill.md) explains what comes back. A complete run on a sample brief is in [`examples/kiln/`](examples/kiln/), and the [landing page](https://abd-rahmane.github.io/ai-uiux-design-resources/) walks through it.

## Contributing

Open a **[Submit a resource](../../issues/new?template=submit-resource.yml)** issue, or edit `data/resources.json` directly and send a pull request. The bar is deliberately high: a resource must remove a real UI/UX bottleneck, be actively maintained, and be more than a thin wrapper. See [CONTRIBUTING.md](CONTRIBUTING.md) for the full criteria.
