# 09 · Using the design-stack skill

> **Goal of this guide:** hand a coding agent your project brief and get back a design stack you can defend, a `DESIGN.md`, and a setup plan, with every choice traced to a line of the brief.

[← 08 · Prompts & DESIGN.md Templates](08-prompts-and-design-md-templates.md) · [Index](../README.md)

This guide is hand-written and has no generated table.

## What it is

`design-stack` is a Claude Code skill shipped with this repository. It reads a brief or PRD, queries the catalogue in `data/resources.json`, and chooses tools for each lifecycle stage by fixed rules. It never recommends from memory: if the catalogue has no entry for a need, it says so.

| It does | It does not |
| --- | --- |
| Extract requirements from the brief and quote the line behind each | Invent requirements the brief does not state |
| Choose one tool per job, with the reason and the caveat | Recommend anything outside the catalogue |
| Draft `docs/design-stack.md` and `DESIGN.md` | Install packages, add MCP servers or store tokens without being told to |
| Ask up to three questions when a decisive fact is missing | Make brand decisions the brief leaves open; it marks them `[DECISION NEEDED]` |

## Install

Inside Claude Code, once:

```text
/plugin install design-stack --marketplace Abd-Rahmane/ai-uiux-design-resources
```

On Claude Code versions before 2.1.275, use two steps:

```text
/plugin marketplace add Abd-Rahmane/ai-uiux-design-resources
/plugin install design-stack@uiux-field-guide
```

The plugin carries its own copy of the catalogue. Run `/plugin update` from time to time to pick up new and corrected entries.

## Write a brief the skill can use

The skill is only as good as the brief. It needs these facts; anything missing becomes a question or a marked assumption.

| The brief should say | Why it changes the stack |
| --- | --- |
| What the product is and its surfaces (app, marketing site, mobile) | Decides which stages apply at all |
| Framework and what is already installed | Existing tools outrank catalogue picks |
| Who is on the team | Decides Canvas-First or Design-Engineer |
| Budget for tools | Removes paid resources |
| Whether a brand exists | Decides how much visual-direction work is needed |
| How much motion and 3D you want, and where | Prevents over- and under-building |
| Accessibility level, privacy rules, performance budget, deadline | Each one eliminates resources by their caveat |

Two templates cover this. Copy one into your project and replace the text in `[BRACKETS]`:

| Template | Use it when | Copy to |
| --- | --- | --- |
| [`templates/BRIEF.template.md`](../templates/BRIEF.template.md) | One page is enough: a new product, a small team, a first release | `BRIEF.md` |
| [`templates/PRD.template.md`](../templates/PRD.template.md) | There are several flows, roles or measurable goals to describe | `docs/PRD.md` |

```bash
curl -o BRIEF.md https://raw.githubusercontent.com/Abd-Rahmane/ai-uiux-design-resources/main/templates/BRIEF.template.md
```

Write "not decided" instead of deleting a section: a stated unknown becomes a question, while a missing section becomes a guess. For a filled-in brief, see [`examples/kiln/BRIEF.md`](../examples/kiln/BRIEF.md).

## Run it

In the project you are starting:

```text
/design-stack:design-stack docs/PRD.md
```

or in plain words: *"Read the brief in docs/PRD.md and set up the design stack."* With no path, it looks for `PRD.md`, `BRIEF.md`, `docs/prd*`, `docs/brief*`, then `README.md`.

## What happens, step by step

1. **Reads the brief and the project.** It also reads `package.json`, framework config, and any existing `DESIGN.md`, tokens and components.
2. **Builds a requirement profile.** Nine dimensions, each with the quoted line of the brief that supports it. Inferences are labelled as assumptions.
3. **Asks, if it must.** At most three questions, in one message, and only about facts that would change the stack.
4. **Chooses the path.** Design-Engineer when the repository is the source of truth; Canvas-First when a design file is.
5. **Selects per stage.** For each of the seven stages it lists the catalogue's candidates and applies the rules below.
6. **Shows the stack and waits.** You approve or change it before any file is written.
7. **Writes the outputs.**

### The selection rules

1. Keep what the project already uses.
2. Eliminate any resource whose caveat hits a stated constraint.
3. Match the ambition, and no more.
4. One tool per job.
5. Skip stages that do not apply.
6. At most three MCP servers and two agent design skills.
7. WCAG 2.2 and the matching platform guideline are always included.

## What you get

| Output | Contents |
| --- | --- |
| `docs/design-stack.md` | Requirement profile, chosen path, the stack table (stage, choice, why it fits, caveat and how it is handled), rejected alternatives, open questions, proposed agent setup, and a quality-gate checklist per stage |
| `DESIGN.md` | Ten sections filled from the brief: intent, colour, typography, layout, shape and motion, components, content, required states, anti-slop rules, do and don't |
| Proposed setup | MCP server entries and install commands, listed for you to apply. Nothing is installed automatically |

## Worked example

The [`examples/kiln/`](../examples/kiln/) folder holds a complete run on a sample brief for a fictional studio-management app:

| File | What it is |
| --- | --- |
| [`BRIEF.md`](../examples/kiln/BRIEF.md) | The input, written for this example |
| [`design-stack.md`](../examples/kiln/design-stack.md) | The decision record the skill produced |
| [`DESIGN.md`](../examples/kiln/DESIGN.md) | The design spec the skill produced |

The outputs were produced by an agent following `skills/design-stack/SKILL.md` in automatic mode, so it recorded assumptions instead of asking questions. They are kept exactly as generated. Read them as an illustration of the process, not as advice for your project.

What the run decided, in brief:

- **Path:** Design-Engineer, because the brief makes the repository the source of truth.
- **Stack:** Mermaid for flows, OKLCH Color Picker, Fontshare and Lucide for visual direction, `DESIGN.md` with CSS custom properties for tokens, shadcn/ui for components, Motion for the one scroll section, Impeccable for critique, Chrome DevTools MCP and axe-core for checks.
- **Turned down:** every design-file tool, all 3D and shader libraries, GSAP, Lenis, Storybook, and three services that would send data to a third party.
- **Left open:** eight questions for the team, eight labelled assumptions, and the items marked `[DECISION NEEDED]` in `DESIGN.md`.

That run also exposed gaps in the skill's rules, such as what counts as the platform guideline for a web-only product and how to treat a job with a single candidate. Those were added to the skill afterwards, so a run today follows slightly fuller rules than the one that produced this example.

## After the run

1. **Read the caveats column first.** Each one names a cost and how the plan deals with it. Disagree there before anything is installed.
2. **Resolve every `[DECISION NEEDED]`** in `DESIGN.md`. These are brand decisions the skill refused to invent.
3. **Apply the setup yourself**, or tell the agent to: *"Apply the agent setup from docs/design-stack.md."*
4. **Point your agent at the spec.** Add to the project's `CLAUDE.md` or `AGENTS.md`: `Read DESIGN.md before any UI work.`
5. **Work the checklist.** The quality gates at the end of `docs/design-stack.md` come from guides [01](01-research-and-discovery.md) to [07](07-foundational-ux-standards.md).

## Changing how it chooses

- **Different rules:** edit [`skills/design-stack/SKILL.md`](../skills/design-stack/SKILL.md). The rules are plain text.
- **Different candidates:** edit `data/resources.json` and run `python3 scripts/sync_and_build.py`. The skill reads whatever the catalogue holds.
- **Query the catalogue yourself:**

  ```bash
  python3 skills/design-stack/shortlist.py --stage ui-systems-and-tokens --pricing free,open-source
  python3 skills/design-stack/shortlist.py --mcp --query figma
  ```

## Limits

- The catalogue is curated, not complete. A good tool that is not listed will not be recommended.
- Pricing and plan limits change faster than the weekly sync can track. Confirm them on the vendor's site before committing.
- Like any agent output, a run can differ from the next one on close calls. The decision record exists so you can check the reasoning.
