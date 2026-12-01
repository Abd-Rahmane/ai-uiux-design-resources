---
name: Kiln
colors:
  surface: "oklch(95.5% 0.008 95)"
  surface-raised: "oklch(98.5% 0.005 95)"
  surface-sunken: "oklch(91.5% 0.010 95)"
  text: "oklch(24% 0.015 80)"
  text-muted: "oklch(44% 0.015 80)"
  border: "oklch(84% 0.012 95)"
  border-strong: "oklch(56% 0.015 90)"
  accent: "oklch(41% 0.14 262)"
  accent-hover: "oklch(35% 0.13 262)"
  accent-contrast: "oklch(98.5% 0.005 95)"
  danger: "oklch(48% 0.17 28)"
  success: "oklch(45% 0.11 150)"
  warning: "oklch(50% 0.10 75)"
  stage-wet: "oklch(50% 0.03 60)"
  stage-leather-hard: "oklch(62% 0.035 65)"
  stage-bone-dry: "oklch(80% 0.025 75)"
  stage-bisque: "oklch(82% 0.05 55)"
  stage-glazed: "oklch(90% 0.015 200)"
  stage-fired: "oklch(50% 0.075 190)"
typography:
  display: { fontFamily: "Bespoke Slab", fontWeight: 600, lineHeight: 1.05 }
  body: { fontFamily: "Archivo", fontSize: "1rem", lineHeight: 1.5 }
spacing: { xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "40px", section: "96px" }
rounded: { sm: "2px", md: "6px", lg: "10px", full: "999px" }
---

# Kiln design system

Draft produced from [`BRIEF.md`](BRIEF.md). The tools named here are justified in [`design-stack.md`](design-stack.md). Colour, type and shape choices are design decisions made for this draft and can be overruled by the team. Items marked `[DECISION NEEDED]` could not be settled from the brief.

## 1. Intent

- **Product:** pottery studio owners and staff use Kiln to "schedule classes, manage memberships and track which member's pieces are in which kiln firing"; members use it to "book classes and see when their work is ready to collect".
- **Feels like:** the firing log clipped to the side of a kiln, and the shelf labels next to it. Ruled lines, sturdy lettering, a row of glaze test tiles. The brief asks for "a well-run workshop: warm, practical, a little tactile".
- **Never looks like:** a SaaS analytics dashboard (grey cards, a blue-to-purple gradient, a row of metric tiles with sparklines). Also never the craft-shop cliche of a cream page, an elegant serif and a terracotta button. The brief says "It must not look like generic SaaS".
- **Signature detail: the stage strip.** A row of six small square tiles, one per stage of a piece: Wet, Leather-hard, Bone dry, Bisque, Glazed, Fired. Tiles up to the current stage are filled with that stage's colour; later tiles are outlined. The current stage is always written next to the strip. The strip appears on every piece in the app, and the landing page scroll section is the same strip enlarged. It is the only place the six stage colours are used.

Why these choices and not the obvious ones:

- **Grey, not cream.** Wet and unfired stoneware is grey. The neutrals are a slip grey with a slight warm tint, which reads as a workshop surface and avoids the cream page.
- **Cobalt, not terracotta.** Cobalt oxide is the blue potters brush onto bisque ware. It gives 8.7:1 against white text, where an orange-brown would need to be much darker to pass. Kept dark and inky so it does not read as product-blue.
- **A slab, not an elegant serif.** Slab lettering is what gets stamped into the base of a pot and printed on log sheets. It carries warmth in headings without the bookish tone.

The stage names and their number are an assumption (see `design-stack.md`, A3). Confirm with studio owners before building the strip.

## 2. Colour

- Neutrals are tinted toward hue 95 for surfaces and hue 80 for text. Never use pure grey, pure white or pure black.
- `accent` is reserved for the primary action and the current selection. One primary action per view. It is never used for links in running text on the marketing pages beyond the main call to action, and never as a stage colour.
- `danger`, `success` and `warning` are for status only, always paired with text or an icon. `warning` covers things like an unpaid membership or a firing that is nearly full.
- The six `stage-*` colours are fills for the stage strip only. They are never text colours and never backgrounds for text. Each tile has a 1px `border-strong` outline, so the pale tiles stay visible against the page, and the stage is always named in text.
- No gradients anywhere.
- Light theme only in the first release. This is an assumption (`design-stack.md`, A2). A dark theme would be a separate palette, not an inversion.
- Supply an sRGB hex fallback before each OKLCH value. Approximate fallbacks: surface `#f2f0ea`, raised `#fbfaf6`, sunken `#e5e3dc`, text `#231f17`, muted `#575249`, border `#cdcbc2`, border-strong `#78746b`, accent `#1c4595`, danger `#a9231e`, success `#196632`.

Contrast, calculated from the token values with the WCAG formula. Confirm in a browser before release.

| Pair | Ratio | Requirement |
| --- | --- | --- |
| `text` on `surface` / `surface-raised` / `surface-sunken` | 14.5 / 15.8 / 12.8 | 4.5 |
| `text-muted` on `surface` / `surface-raised` / `surface-sunken` | 6.8 / 7.5 / 6.1 | 4.5 |
| `accent-contrast` on `accent` / `accent-hover` | 8.7 / 11.1 | 4.5 |
| `accent` on `surface` (focus ring, selected marker) | 7.9 | 3 |
| `danger` on `surface` / `surface-sunken` | 6.3 / 5.6 | 4.5 |
| `success` on `surface` / `surface-sunken` | 6.2 / 5.5 | 4.5 |
| `warning` on `surface` / `surface-sunken` | 5.4 / 4.8 | 4.5 |
| `border-strong` on `surface` / `surface-raised` / `surface-sunken` (input and tile outlines) | 4.1 / 4.5 / 3.6 | 3 |

`border` (1.4:1 on `surface`) is for dividers that carry no meaning on their own. Any boundary a user needs in order to find a control uses `border-strong`.

## 3. Typography

- **Display: Bespoke Slab, weight 600.** Page titles, class times, counts and the wordmark. Chosen because a sturdy slab stays readable in a glance from a step away, which suits staff who "glance at the screen between tasks".
- **Text: Archivo, weights 400 and 600.** Everything else. Chosen because it is a plain grotesque with open shapes at small sizes, it is a variable font, and it is published under SIL OFL, so the file can be self-hosted without a licence question.
- No third family and no monospace. Times, prices and counts use `font-variant-numeric: tabular-nums` so columns line up. Whether both fonts ship tabular figures was not verified; check before adopting.
- Both families come from Fontshare. Read the ITF Free Font License before committing the Bespoke Slab file. Self-host both, subset to Latin, `font-display: swap`, and preload only Archivo 400.
- Scale ratio 1.25. Sizes: 13 / 16 / 20 / 25 / 31 / 39 / 49 / 61. Nothing outside the scale.
  - Member view and marketing body: 16.
  - Studio app primary row text (member names, class names, times): 20, because it is read from a shared tablet at arm's length.
  - Studio "Today" view, the current or next class time: 49.
  - Marketing headline: 61 at 1024px and up, 39 under 640px.
  - 13 is for captions and stage labels only, never for anything a user must act on.
- Measure 60 to 75 characters. Sentence case everywhere. No all-caps.
- `[DECISION NEEDED]` Clock and date format (24-hour or 12-hour, day-month order). The brief says "several customer studios are in the EU" and rules out multi-language support, but does not say whether format is fixed or set per studio.

## 4. Layout and density

- 12-column grid, max content width 1200px, gutters `md`, page padding `lg` (`md` under 640px).
- Spacing groups content: `sm` within a group, `lg` between groups, `section` between marketing sections.
- **Density: comfortable, and larger than a desktop dashboard.** The brief says staff work "with wet or dusty hands, often on a shared tablet".
  - Studio app: controls 56px tall, list rows at least 64px, every target at least 48 x 48px with 8px between targets.
  - Member view: controls 48px tall, targets at least 48 x 48px.
  - These exceed the 24 x 24px minimum in WCAG 2.2 criterion 2.5.8 on purpose.
- Nothing in the studio app depends on hover, drag, swipe, long-press or double-tap. A knuckle tap must be enough for every action.
- Each view has one dominant element:
  - Studio "Today": the current or next class, with its time at 49px, taking the top third.
  - Firings: the kiln that is loading or firing now, with its pieces listed by shelf.
  - Member home: the member's next booking, then their pieces with stage strips.
- Studio app navigation: a left rail with icon and label at 1024px and up; a bottom bar with four destinations (Schedule, Members, Firings, Payments) below that. Member view: a bottom bar.
- Breakpoints: 640, 768, 1024, 1280. Design from 320px up. No horizontal scroll. Tables become stacked rows under 768px, not sideways scrollers.

## 5. Shape, depth and motion

- Radius: `sm` (2px) for stage tiles, chips and tags, cut square like a paper label. `md` (6px) for buttons, inputs and rows. `lg` (10px) for dialogs and sheets. `full` only for avatars. Never mix on one object.
- Depth: borders express structure. Levels: flat (page), raised (menus and popovers, `surface-raised` with a `border-strong` edge), overlay (dialogs, the one place a shadow is allowed, over a dimmed page).
- Ruled lines, not boxes: lists and schedules use a 1px `border` rule between rows, like a log sheet.
- Motion tokens: 150ms for feedback, 250ms for transitions, ease-out `cubic-bezier(0.16, 1, 0.3, 1)`. Under `prefers-reduced-motion: reduce` both durations are 0ms.
- **In the app:** CSS transitions only, and only where they explain a change: a sheet sliding in from the edge it belongs to, a row moving when a piece changes firing, a stage tile filling when a stage is marked. No entrance animations, no animated counters, no skeleton shimmer. The brief says "only functional transitions. Nothing decorative."
- **On the landing page:** one scroll-driven section, placed below the first viewport. A sticky stage strip stays in view while six drawings of one piece cross-fade and the matching tile fills, "from wet clay to glazed and fired".
  - Animate `transform` and `opacity` only. Native scroll; no scroll smoothing.
  - The six drawings and their captions are in the server-rendered HTML as an ordered list. Without JavaScript, or with reduced motion, the section is that list laid out as six static panels. Nothing is hidden.
  - The Motion library is loaded only by this section, after first paint. It must not be in the app bundle or the landing page's initial bundle.
  - The LCP element on the landing page is the headline text. No image or script sits above it. The brief requires "LCP under 2.5 seconds on a mid-range Android phone on 4G".

## 6. Components

- Library: shadcn/ui, copied into the repository and restyled with the tokens above before any screen is built. Install from the registry before building anything new.
- Permitted components for the first release: button, input, textarea, select, checkbox, radio group, switch, label, dialog, sheet, dropdown menu, popover, tabs, table, toast, tooltip, calendar. Adding to this list is a decision, since every copied file is maintained by the team.
- Buttons: one `primary` per view; `secondary` for alternatives; `ghost` for tertiary; `danger` only for destructive confirms.
- Forms: label above the field, help text below, validate on blur, errors say how to fix. Never ask for the same information twice in one flow.
- Icons: Lucide only, 24px, 2px stroke, from this list: calendar, users, flame, credit-card, plus, check, x, chevron-left, chevron-right, search, clock, alert-triangle, log-out. Every icon sits next to a text label. The selected navigation item is shown with weight 600 and a 3px `accent` bar, since the set has no filled variants. No emoji in the interface.
- Kiln-specific components, built on the tokens and not taken from a registry:
  - **Stage strip:** six 16px tiles (24px in the studio app) with 4px gaps, plus the current stage as text. Exposed to assistive technology as text, for example "Stage 4 of 6: Bisque".
  - **Piece row:** member name, piece description, stage strip, firing and shelf.
  - **Firing sheet:** one kiln firing with its pieces grouped by shelf, ruled like a log.
  - **Class slot:** time in display type, class name, places taken out of places total.
- Undo over confirmation: marking a stage or moving a piece applies at once and shows a toast with "Undo" for 10 seconds. Only deletion and payment actions ask for confirmation.
- `[DECISION NEEDED]` How a staff member is identified on a shared tablet. The brief describes "a shared tablet" but not sign-in. This decides whether the header shows a person or the studio.
- `[DECISION NEEDED]` A logo mark. The brief says "there is no brand yet beyond the name". Until one exists, the wordmark is "Kiln" in Bespoke Slab 600 with no symbol.
- If a needed component does not exist, stop and say so instead of improvising.

## 7. Content

- Voice: plain and practical, the way a studio manager writes on the noticeboard. Short sentences. No exclamation marks.
- Use the studio's nouns: class, member, membership, piece, firing, kiln, shelf, bisque, glaze, collect. A member's work is a "piece", never an "item" or "order". A kiln run is a "firing", never a "batch" or "job".
- Buttons are verbs with their object: "Book class", "Add piece", "Load kiln", "Mark as fired", "Mark collected". Never "Submit" or "OK".
- State what happened and what to do next: "Bisque firing 12 is cooling. Pieces can be collected from Thursday."
- Dates name the day: "Thursday 14 May", not "in 3 days" alone.
- No filler headings, no invented metrics, no lorem ipsum. Use the fixtures file. Fixtures are invented people and studios only; real member names, contact details and payment status never go into fixtures, screenshots or prompts. The brief says they "must not be uploaded to third-party AI or analytics services".
- Marketing copy speaks to studio owners about classes, memberships and firings. No customer counts or testimonials until real ones exist.

## 8. Required states

Every view ships with: empty (first use and filtered), loading, error, partial, ideal, extreme content, read-only. Every control ships with: hover, focus-visible, active, disabled.

Kiln-specific cases that must be designed, not left to defaults:

- A new studio with no classes, no members and no firings.
- A class that is full, and a class with nobody booked.
- A firing with no pieces, and one with 80 pieces across six shelves.
- A member with no pieces, and a member with 40.
- A piece with no member attached, and a 200-character member name.
- A payment that is overdue (status text plus `warning`, never colour alone).
- Staff role with read-only access to payments.
- The tablet losing its connection mid-task: show what was saved and what was not.

Focus: a 3px `accent` outline with a 2px offset on every interactive element. Sticky bars and toasts must not cover the focused element (WCAG 2.2 criterion 2.4.11).

## 9. Anti-slop rules

1. No default palette: colour roles only, one accent, no gradient. Stage colours appear only in the stage strip.
2. No default typography: Bespoke Slab and Archivo on the scale above; hierarchy through size contrast, with the largest text at least 2.5 times the body size.
3. No card soup: one dominant element per view; lists are ruled rows, and a bordered container is used only for a discrete object a user acts on, such as a firing.
4. No filler: real content from fixtures, one icon set with labels, no emoji, no ornamental sparkles, no metric tiles on the dashboard unless an owner asked for that number.
5. No happy-path-only UI: all states in section 8, operable by keyboard and by a single tap, AA contrast.

## 10. Do / Don't

- Do reuse tokens and components. Don't introduce raw hex, px or one-off variants.
- Do align to the grid and spacing scale. Don't nudge with arbitrary margins.
- Do screenshot at 320, 768, 1024 and 1440px and compare against this file before reporting done.
- Do test the studio app on a tablet with one knuckle, not a mouse.
- Do show the stage in words wherever the stage strip appears.
- Don't centre everything, add a hero gradient, or wrap sections in identical cards.
- Don't use the accent for decoration, or a stage colour outside the stage strip.
- Don't add an animation to the app unless it explains where something went.
- Don't add a clay texture, paper grain or hand-drawn font to make it feel crafted. The tactile part is the ruled sheet, the square labels and the stage tiles.
- Don't put real member data in a prompt, a fixture, a screenshot or an analytics event.
