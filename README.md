# MoveBangkok 🇹🇭

**One pass to every studio in Bangkok.** MoveBangkok is a marketplace that
aggregates and hosts every dance, pole, pilates, yoga, movement, muay thai,
aerial, music and acting studio across Bangkok — bookable by locals and
travellers with a single pass, ClassPass/Mindbody style, localized for Thailand.

This repository contains **two deliverables**:

1. **The product** — a runnable Next.js web-app MVP (this repo).
2. **The business** — the revenue model, a fair studio partner agreement, an
   outreach playbook, financial projections and a roadmap, in [`/docs`](./docs).

---

## What's in the app

| Route | What it does |
| --- | --- |
| `/` | Marketing home — hero, discipline grid, featured studios, dual tourist/local paths, how-it-works, studio CTA. |
| `/discover` | Browse **all studios** with live search + filter by discipline & neighborhood. |
| `/classes` | A **weekly timetable** across every studio, filterable by day and discipline. |
| `/studios/[slug]` | A studio profile with details, amenities, languages and its **weekly schedule**. |
| `/pricing` | **Passes & memberships** — tourist Explorer passes and local monthly plans (hybrid credits model). |
| `/partners` | **For Studios** — value prop, transparent rate table, FAQ and an apply form. |

The dataset (studios, classes, membership plans) lives in [`/lib/data`](./lib/data)
and is fully seeded — no database or API keys required to run.

## Revenue model (summary)

A **hybrid** model, detailed in [`docs/business-model.md`](./docs/business-model.md):

- **Credit passes** — tourists buy one-time Explorer passes; locals buy monthly
  memberships. Members book across every studio with a shared credit pool. The
  platform reimburses studios a wholesale rate per visit and keeps the spread.
- **Booking commission** — 15–20% on full-price direct drop-ins.
- **Optional studio SaaS** — free listing, or paid tiers for scheduling/CRM tools.
- **Featured placement** — a secondary promoted-listing line.

The **Studio Partner Agreement** ([`docs/partner-agreement.md`](./docs/partner-agreement.md))
is deliberately fair: non-exclusive, 30-day exit, transparent rates, PDPA-compliant.

> ⚠️ The contract and financial documents are **non-binding templates** for
> planning. Have a licensed Thai lawyer and accountant review them before use.

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) + React 18
- TypeScript (strict)
- Tailwind CSS
- No external data services — seed data is bundled, and thumbnails are generated
  offline as CSS gradients (no image hosting needed).

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
```

Other scripts:

```bash
npm run build       # production build
npm run start       # serve the production build
npm run typecheck   # tsc --noEmit
```

## Project structure

```
app/            Next.js routes (home, discover, classes, studios/[slug], pricing, partners)
components/     UI components (Nav, Footer, StudioCard, filters, gradient thumbnails)
lib/
  types.ts       Core domain types (the contract the data conforms to)
  disciplines.ts Discipline catalog + display metadata
  queries.ts     Data-access helpers used by the pages
  utils.ts       Formatting helpers (THB, gradients, ratings)
  data/          Seed data: studios.ts, classes.ts, plans.ts
docs/           Business model, partner agreement, outreach playbook, projections, roadmap
```

## The "agent team" operating model

MoveBangkok is designed to be run by a small set of automated agents that handle
the marketplace top to bottom — studio **discovery**, **outreach**, **onboarding**,
schedule **sync**, and **content**. See the roadmap in
[`docs/roadmap.md`](./docs/roadmap.md) for how each agent maps to a real workflow
(and to the connected tools like HubSpot, Airtable, Gmail and Stripe).

## Status

Prototype / MVP foundation. Bookings, payments and auth are stubbed for the demo —
the next milestone wires checkout (Stripe/PromptPay), studio auth, and a real
schedule-sync integration.
