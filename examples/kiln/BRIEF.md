# Kiln: project brief

> A sample brief written for this repository's worked example. Kiln is not a real product.

## What we are building

Kiln is a web app for independent pottery studios. Studio owners use it to schedule classes, manage memberships and track which member's pieces are in which kiln firing. Members use it to book classes and see when their work is ready to collect.

Two surfaces ship in the first release:

1. **The studio app**: a dashboard for owners and staff (schedule, members, firings, payments overview) and a lighter member view for booking.
2. **A marketing site**: one landing page and a pricing page that explain Kiln to studio owners and take sign-ups.

## Who it is for

- **Studio owners and staff.** Usually not technical. They work at a front desk with wet or dusty hands, often on a shared tablet, and glance at the screen between tasks.
- **Members.** Book on their phone, mostly in the evening.

## Team and timeline

- Two people: one design engineer who does both design and frontend, and one full-stack engineer.
- No dedicated researcher. We can talk to six studio owners we already know.
- First release in ten weeks.

## Technical context

- Next.js (App Router), TypeScript and Tailwind CSS are already set up. Nothing else is installed yet.
- The repository is where decisions live. We do not maintain a separate design file today and would rather not start.
- We build with Claude Code.

## Brand

There is no brand yet beyond the name. It should feel like a well-run workshop: warm, practical, a little tactile. It must not look like generic SaaS.

## Motion

- In the app: only functional transitions. Nothing decorative.
- On the marketing landing page: we would like one scroll-driven section that shows a piece moving through the stages from wet clay to glazed and fired.

## Constraints

- **Budget:** free and open-source tools only, with at most one paid subscription under 30 USD a month.
- **Accessibility:** WCAG 2.2 AA is required. Several customer studios are in the EU.
- **Performance:** the marketing page must reach LCP under 2.5 seconds on a mid-range Android phone on 4G.
- **Privacy:** member names, contact details and payment status are personal data. They must not be uploaded to third-party AI or analytics services.

## Out of scope for the first release

Native mobile apps, a point-of-sale integration, and multi-language support.
