# 08 · Prompts & DESIGN.md Templates

> **Goal of this guide:** copy-pasteable prompts and a reusable `DESIGN.md` that keep generated UI specific to your product instead of the statistical average of the internet.

[← 07 · Foundational UX Standards](07-foundational-ux-standards.md) · [Index](../README.md)

This guide is hand-written and has no generated table. Replace anything in `[BRACKETS]`.

## The 5 Anti-AI-Slop rules

"AI slop" is what you get when a model fills every unspecified decision with its most probable answer. Each rule below removes one default. Each has a check you can run on a screenshot.

### 1. No default palette — colour must be assigned a job

- **The slop:** a purple-to-blue gradient, grey-on-white surfaces, one decorative accent used everywhere.
- **The rule:** define colour *roles* on tinted neutrals before any screen exists. One accent, reserved for the primary action and the current selection. No gradient unless the direction brief names one and says where.
- **Check:** list every place the accent appears. If it marks more than two kinds of thing, it is decoration.

### 2. No default typography — pair with intent, build contrast with scale

- **The slop:** one neutral sans at three near-identical sizes, with weight as the only hierarchy.
- **The rule:** choose a display face with character and a text face for legibility, and say why each was chosen. Adjacent levels in the hierarchy differ by a ratio of at least 1.25; the largest text on a view is at least 2.5× the body size.
- **Check:** blur the screenshot. If you cannot still rank the three most important things, the hierarchy is too flat.

### 3. No card soup — layout must rank the content

- **The slop:** everything in identical rounded cards, in a three-column grid, with identical padding and shadow.
- **The rule:** decide the single most important thing on the view and give it disproportionate space. Use a card only when the content is a discrete, actionable object. Vary spacing to group: tight inside a group, generous between groups. Radius and elevation come from a scale with stated meanings, not one value everywhere.
- **Check:** count the cards. If removing every border and shadow loses no meaning, they were not needed.

### 4. No filler — real content, and no ornament that says nothing

- **The slop:** "Welcome back! 👋", "Supercharge your workflow", emoji as icons, sparkle icons on anything AI, invented statistics, lorem ipsum.
- **The rule:** write with real product nouns, real numbers and real lengths. Every heading states something specific to this product. Icons come from one set and appear only where they speed recognition. No emoji in UI chrome.
- **Check:** swap the logo for a competitor's. If the copy still makes sense, it is filler.

### 5. No happy-path-only UI — design every state and every input method

- **The slop:** one perfect screen with four tidy records; no empty, loading, error or permission state; hover styles but no focus styles; motion with no purpose.
- **The rule:** every view ships with empty, loading, error, extreme-content and permission states. Every interactive element has hover, focus-visible, active and disabled styles. Text contrast meets WCAG 2.2 AA. Motion explains a change, uses `transform` and `opacity`, and has a reduced-motion path.
- **Check:** tab through the screen with the mouse unplugged, then load it with zero records and with a 200-character name.

Paste these five rules into your `DESIGN.md` (the starter below already includes them) so they apply to every task, not only the ones where you remember.

## Prompt templates

### Direction brief

Use first, before any UI is generated.

```text
You are helping me set a visual direction for [PRODUCT], used by [AUDIENCE] to [CORE JOB].

Context: [2-3 SENTENCES ON BRAND, MARKET, CONSTRAINTS]
It should feel like: [CONCRETE REFERENCE, NOT AN ADJECTIVE]
It must never look like: [SPECIFIC THINGS TO AVOID]

Propose 3 directions that are genuinely different from each other. For each give:
1. A two-word name and one sentence on the feeling
2. Palette: 12-step tinted neutral, one accent, semantic colours, in OKLCH
3. Type pairing with a reason for each face, and a scale
4. Shape and depth: radius scale, border vs shadow, density
5. One signature detail that makes it recognisable
6. The main risk of this direction

Do not use purple or blue gradients, glassmorphism, or Inter unless I asked for them.
End with which direction you would pick for this audience and why.
```

### Sitemap and object map

```text
Product: [PRODUCT]. Users: [ROLES]. Research summary: [KEY INSIGHTS WITH COUNTS]

1. List the core objects, their relationships, and the actions each role can take on each.
2. Derive a sitemap from the objects. Mark which are top-level destinations and which are contextual.
3. Output the sitemap as a Mermaid flowchart.
4. List 6 tree-test tasks I can use to validate findability, with the expected path for each.
5. List the assumptions you made that I should check with users.
```

### Edge-case state map

```text
Screen: [SCREEN NAME]. Purpose: [USER GOAL]. Data shown: [OBJECTS AND FIELDS]. Roles: [ROLES]

Produce a state matrix covering: empty (first use / cleared / filtered), loading, partial failure,
error (recoverable / permanent), ideal, extreme content (1 item, 10,000 items, longest strings),
permission (read-only / no access / plan limit), offline or stale.

For each state give: trigger, what the user sees, the primary action, and the exact copy.
Then output a Mermaid stateDiagram-v2 of the transitions.
Flag any state where you had to guess a business rule.
```

### Component from the design system

```text
Build [COMPONENT / SCREEN] for [USER GOAL].

Before writing code:
- Read DESIGN.md and the token file at [PATH].
- Check the component registry / Storybook for existing components and reuse them.
  Tell me if you need a component that does not exist instead of improvising one.

Requirements:
- Semantic tokens only. No raw colours, spacing or radius values.
- States: empty, loading, error, ideal, extreme content, read-only.
- Interaction: hover, focus-visible, active, disabled. Full keyboard operation.
- Responsive from 320px to 1440px with no horizontal scroll.
- Motion on transform/opacity only, with a prefers-reduced-motion fallback.
- Real content from [FIXTURE / EXAMPLES], no lorem ipsum.

When done: screenshot at 375, 768 and 1440px in each theme, compare against [DESIGN REFERENCE],
list any differences, and fix them before reporting.
```

### Heuristic audit

```text
Audit this flow: [URL OR SCREENSHOTS]. User: [WHO]. Goal: [WHAT THEY ARE TRYING TO DO].

Walk the flow as that user. Evaluate against Nielsen's 10 usability heuristics.
For every issue return one table row:
screen | element | heuristic # and name | evidence (quote the label, count the steps, or measure it) | severity 0-4 | fix

Rules:
- No finding without evidence I can verify.
- Separate what you observed from what you inferred.
- Do not pad the list. Five real problems beat twenty weak ones.
- Finish with the 3 changes that would most improve task success, and what you could not assess.
```

### WCAG 2.2 audit

```text
Audit [URL / COMPONENT] against WCAG 2.2 Level A and AA.

1. Run axe (tags: wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa) and report violations grouped by rule.
2. Using only the keyboard, complete [PRIMARY TASK]. Report: tab order, any trap,
   any control you could not reach or operate, and whether focus was ever hidden.
3. Check specifically: 1.4.3 contrast, 1.4.10 reflow at 320px, 1.4.11 non-text contrast,
   2.4.11 focus not obscured, 2.5.7 dragging alternatives, 2.5.8 target size, 3.3.7 redundant entry,
   3.3.8 accessible authentication.

For each failure: success criterion, element, what fails, and a code-level fix.
State clearly which checks need a human with a screen reader, and do not mark those as passed.
```

### CRO audit

```text
Page: [URL]. Conversion goal: [ACTION]. Audience and traffic source: [WHO, FROM WHERE].
Current data: [FUNNEL NUMBERS, DROP-OFF STEP, DEVICE SPLIT, REPLAY OBSERVATIONS]

Audit the drop-off step for: clarity of the value proposition in the first viewport, a single
primary action, form friction, trust signals near the commitment, load speed, mobile ergonomics.

Return each finding as a hypothesis:
"Because [EVIDENCE], changing [ELEMENT] to [VARIANT] should raise [METRIC] for [SEGMENT]."
Rank by evidence strength, reach and effort. Mark which findings rest on data I gave you
and which are your judgement. Do not recommend urgency tricks, hidden costs or confirmshaming.
```

### Design critique

```text
Critique this design: [IMAGE / URL]. It is for [AUDIENCE] to [GOAL]. Stage: [EXPLORATION / REFINEMENT / PRE-SHIP].

Structure the critique as:
1. What is working, and why (2-3 points)
2. Hierarchy: what the eye lands on first, second, third. Is that the right order?
3. The single biggest problem
4. Specific changes, each tied to a principle or a guideline, not taste
5. Which of the 5 Anti-AI-Slop rules it breaks, if any

Be direct. Do not soften the main problem.
```

## DESIGN.md starter

Copy the block below to `DESIGN.md` in your repository root, fill in the brackets, and reference it from `CLAUDE.md` / `AGENTS.md` with one line: *"Read DESIGN.md before any UI work."* The front matter follows the open [DESIGN.md format](https://github.com/google-labs-code/design.md); check its current spec if you rely on tooling that parses it.

````markdown
---
name: [PRODUCT NAME]
colors:
  surface: "oklch(98.5% 0.004 85)"
  surface-raised: "oklch(100% 0 0)"
  text: "oklch(21% 0.012 85)"
  text-muted: "oklch(48% 0.012 85)"
  border: "oklch(90% 0.006 85)"
  accent: "oklch(62% 0.17 35)"
  accent-contrast: "oklch(99% 0 0)"
  danger: "oklch(55% 0.2 27)"
  success: "oklch(58% 0.14 150)"
typography:
  display: { fontFamily: "[DISPLAY FACE]", fontWeight: 600, lineHeight: 1.05 }
  body: { fontFamily: "[TEXT FACE]", fontSize: "1rem", lineHeight: 1.55 }
  mono: { fontFamily: "[MONO FACE]", fontSize: "0.875rem" }
spacing: { xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "40px", section: "96px" }
rounded: { sm: "4px", md: "8px", lg: "16px", full: "999px" }
---

# [PRODUCT NAME] design system

## 1. Intent

- **Product:** [ONE SENTENCE: WHO USES IT TO DO WHAT]
- **Feels like:** [CONCRETE REFERENCE]
- **Never looks like:** [SPECIFIC ANTI-REFERENCES]
- **Signature detail:** [THE ONE THING THAT MAKES IT RECOGNISABLE]

## 2. Colour

- Neutrals are tinted toward hue [N]. Never use pure grey or pure black.
- `accent` is reserved for the primary action and the current selection. One per view.
- `danger` and `success` are for status only, always paired with text or an icon.
- Dark theme is a separate palette defined in [PATH], not an inversion.
- All text meets WCAG 2.2 AA: 4.5:1 body, 3:1 large text and UI boundaries.

## 3. Typography

- **Display — [FACE]:** headings and numerals that carry the personality. Chosen because [REASON].
- **Text — [FACE]:** everything else. Chosen because [REASON].
- Scale ratio 1.25. Sizes: 12 / 14 / 16 / 20 / 25 / 31 / 49. Nothing outside the scale.
- Measure 60-75 characters. Sentence case everywhere. No all-caps beyond 12px labels.

## 4. Layout and density

- 12-column grid, max content width [N]px, gutters `md`, page padding `lg` (`md` under 640px).
- Spacing groups content: `sm` within a group, `lg` between groups, `section` between sections.
- Density: [COMPACT / COMFORTABLE]. Table rows [N]px, controls [N]px tall, targets at least 24x24px.
- Breakpoints: 640, 768, 1024, 1280. Design from 320px up. No horizontal scroll.

## 5. Shape, depth and motion

- Radius: `sm` inputs and chips, `md` buttons and cards, `lg` dialogs. Never mix on one object.
- Depth: [BORDERS / SHADOWS] express elevation. Levels: flat, raised (menus), overlay (dialogs).
- Motion: 150ms for feedback, 250ms for transitions, ease-out `cubic-bezier(0.16, 1, 0.3, 1)`.
  Animate transform and opacity only. Honour `prefers-reduced-motion`.

## 6. Components

- Library: [LIBRARY / REGISTRY]. Install from it before building anything new.
- Buttons: one `primary` per view; `secondary` for alternatives; `ghost` for tertiary; `danger` only for destructive confirms.
- Forms: label above the field, help text below, validate on blur, errors say how to fix.
- Icons: [ICON SET] only, [N]px, 1.5px stroke. No emoji in the interface.
- If a needed component does not exist, stop and say so instead of improvising.

## 7. Content

- Voice: [PLAIN / PRECISE / WARM]. Use the product's nouns: [GLOSSARY TERMS].
- Buttons are verbs ("Send invoice"), never "Submit" or "OK".
- No filler headings, no invented metrics, no lorem ipsum. Use fixtures in [PATH].

## 8. Required states

Every view ships with: empty (first use and filtered), loading, error, partial, ideal,
extreme content, read-only. Every control ships with: hover, focus-visible, active, disabled.

## 9. Anti-slop rules

1. No default palette: colour roles only, one accent, no gradient unless section 1 names it.
2. No default typography: use the pairing and scale above; hierarchy through size contrast.
3. No card soup: one dominant element per view; cards only for discrete, actionable objects.
4. No filler: real content, one icon set, no emoji, no ornamental sparkles.
5. No happy-path-only UI: all states in section 8, keyboard operable, AA contrast.

## 10. Do / Don't

- Do reuse tokens and components. Don't introduce raw hex, px or one-off variants.
- Do align to the grid and spacing scale. Don't nudge with arbitrary margins.
- Do screenshot at 375, 768 and 1440px and compare before reporting done.
- Don't centre everything, add a hero gradient, or wrap sections in identical cards.
````

## Keeping the template honest

- Generate the front matter from your token source in CI so it cannot drift.
- Review the prose whenever a component API or brand decision changes.
- If an agent keeps breaking a rule, the rule is probably vague. Rewrite it as something checkable.
