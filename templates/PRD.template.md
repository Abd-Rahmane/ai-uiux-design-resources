# [PRODUCT OR FEATURE NAME]: product requirements

<!--
How to use this template
1. Copy it to your project as docs/PRD.md.
2. Replace everything in [BRACKETS]. Delete the guidance comments like this one.
3. Use this instead of the one-page brief when the product has several flows,
   roles or releases to describe. Sections 8 to 11 are what the design-stack
   skill reads most closely; do not skip them.
4. Run the skill: /design-stack:design-stack docs/PRD.md
-->

| | |
| --- | --- |
| Owner | [NAME OR ROLE] |
| Status | [Draft / In review / Approved] |
| Last updated | [YYYY-MM-DD] |
| Target release | [DATE OR MILESTONE] |

## 1. Problem

[What is wrong today, for whom, and how you know. Cite the evidence: interviews, support tickets, analytics. Two short paragraphs at most.]

## 2. Goals and how we will measure them

| Goal | Metric | Target | Measured how |
| --- | --- | --- | --- |
| [e.g. New owners set up their first class] | [Activation rate] | [60% within 7 days] | [Product analytics / manual count] |
| [GOAL] | [METRIC] | [TARGET] | [METHOD] |

**Non-goals:** [What this release is explicitly not trying to achieve.]

## 3. Users and context of use

<!-- One row per group. "Context" is where design decisions come from. -->

| User group | What they need to get done | Context: device, environment, attention, expertise |
| --- | --- | --- |
| [GROUP] | [JOB TO BE DONE] | [e.g. shared tablet at a front desk, interrupted often, not technical] |
| [GROUP] | [JOB TO BE DONE] | [CONTEXT] |

## 4. Scope

Surfaces: [web app / marketing site / mobile app / email / admin]

| # | Feature | Priority | Notes |
| --- | --- | --- | --- |
| F1 | [FEATURE] | Must | [NOTE] |
| F2 | [FEATURE] | Should | [NOTE] |
| F3 | [FEATURE] | Could | [NOTE] |

**Out of scope:** [Features and platforms deliberately left for later.]

## 5. Key flows

<!-- Three to six flows. One line of steps each is enough; diagrams can come later. -->

1. **[FLOW NAME]:** [start] → [step] → [step] → [successful end state]
2. **[FLOW NAME]:** [steps]
3. **[FLOW NAME]:** [steps]

## 6. Roles and permissions

| Role | Can see | Can change |
| --- | --- | --- |
| [ROLE] | [WHAT] | [WHAT] |
| [ROLE] | [WHAT] | [WHAT] |

## 7. States and edge cases

<!-- The cases that are forgotten until late. List what you already know. -->

- **Empty:** [first use, nothing created yet, filters that match nothing]
- **Volume:** [realistic and extreme counts: 1 item, 10,000 items, very long names]
- **Errors:** [what can fail, and what the person can do next]
- **Permissions:** [read-only users, expired plans, no access]
- **Connectivity:** [slow network, offline, stale data]

## 8. Design requirements

- **Existing brand:** [guidelines at LINK / logo and colours only / none]
- **It should feel like:** [a concrete reference, not an adjective]
- **It must never look like:** [specific things to avoid]
- **Themes:** [light only / light and dark]
- **Content and tone:** [plain, precise, warm; key terms the interface must use]
- **Languages:** [e.g. English only / English and French, right-to-left later]
- **Motion in the product:** [none / functional transitions only / rich interaction]
- **Motion on marketing pages:** [none / one scroll-driven section / storytelling / 3D or shaders]

## 9. Technical context

- **Framework and language:** [e.g. Next.js App Router, TypeScript / not chosen]
- **Styling:** [e.g. Tailwind CSS v4 / not chosen]
- **Existing design system or component library:** [name and location, or none]
- **Design tool in use:** [Figma / Penpot / none]
- **Where design decisions live:** [code repository / design file / not decided]
- **Tools already paid for:** [coding agent, design tool, analytics, testing]
- **Integrations and data sources:** [APIs, auth, payments]

## 10. Constraints

| Constraint | Requirement |
| --- | --- |
| Budget for tools | [free and open source only / up to AMOUNT per month / no limit] |
| Accessibility | [e.g. WCAG 2.2 AA required] |
| Performance | [e.g. LCP under 2.5 s, INP under 200 ms on a mid-range phone on 4G] |
| Privacy and data | [what is personal or confidential, and where it may not be sent] |
| Compliance | [GDPR, HIPAA, PCI, sector rules, or none] |
| Browsers and devices | [support matrix] |

## 11. Team, research access and timeline

- **Team:** [roles and headcount; who does design, who does frontend]
- **Research access:** [customers you can interview, live traffic, or none]
- **Milestones:** [design direction by DATE, first usable build by DATE, release by DATE]

## 12. Risks and open questions

| Risk or question | Owner | Needed by |
| --- | --- | --- |
| [e.g. No decision yet on dark theme] | [NAME] | [DATE] |
| [ITEM] | [NAME] | [DATE] |
