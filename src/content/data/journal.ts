import type { JournalPost } from "../types";

/**
 * Journal posts. Every entry here is real, dated, and written by the Studio —
 * an empty journal is a better signal than a padded one, so placeholders never
 * ship (PRD §2). Newest first is enforced by the repository, not by this order.
 */

export const JOURNAL: JournalPost[] = [
  {
    slug: "factory-job-tracking-paper-excel",
    title: "Factory job tracking: what to move out of paper and Excel first",
    seoTitle: "Factory Job Tracking Beyond Paper and Excel",
    seoDescription: "See which factory job records to digitise first, how workers, quality and dispatch share updates, and what to test before replacing spreadsheets.",
    summary: "Start by giving production, quality and dispatch one record per job. Here’s what to capture, what to leave in Excel, and how to test the change.",
    readingMinutes: 4,
    accent: "operations",
    tags: ["factory job tracking","manufacturing","quality checks","production"],
    ctaPath: "/contact?type=software",
    ctaLabel: "Discuss one factory workflow",
    relatedContentIds: ["venture-verity"],
    kind: "journal",
    id: "journal-factory-job-tracking-paper-excel",
    type: "perspective",
    byline: "PlotArmour Studio",
    visibility: "public",
    ownerId: "person-studio-lead",
    createdAt: "2026-12-07",
    updatedAt: "2026-12-07",
    publishedAt: "2026-12-07",
    canonicalPath: "/journal/factory-job-tracking-paper-excel",
    body: `If your factory tracks jobs on paper or in different Excel sheets, don’t begin by moving every spreadsheet into a new system. Give one shift and one supervisor a shared record for one repeat job. Production updates it, quality adds its verdict, and dispatch sees whether the job is ready to leave.

## Decide what counts as one job

Use the level your teams already hand over: a work order, a batch or a customer order line. Give that record an ID, a planned quantity, a due date and a link to the approved drawing or specification. Assign a person who can answer for each next step. Avoid changing ID conventions and the process at the same time unless duplicate IDs are the problem.

For example, a fabrication team might cut enclosures against drawing revision C. Put that revision on the job record. If revision D is approved, show who approved it and whether material was already cut. A job marked “in production” can’t tell the team which drawing is valid.

::cta[Book a free Verity demo](https://verity.plotarmour.in/demo/)

## Capture the handoff, not every keystroke

- **Production:** a worker or supervisor updates the completed quantity, flags scrap or a blocker, and hands the job to QC. A phone form with the job already selected can be quicker to use than a dense spreadsheet.
- **Quality:** the inspector sees the approved specification and records a pass, hold or rework decision, with a note or photo when needed. Only the agreed role should clear a hold.
- **Dispatch:** packing staff see which quantity has been cleared, what is still on hold and where to find the dispatch documents. Track partial clearance separately; “ready” should not silently include units still in rework.
- **Management:** look at jobs that are overdue, blocked or waiting for a decision. A manager’s dashboard should say who can unblock each one, not just count red and green rows.

## Leave the rest alone for the first test

Keep accounting, payroll or another authoritative system in place if it already does its job. Agree which system owns each field before linking tools. For instance, the job tracker can own QC status while the accounting system still owns invoices. A simple export is enough for the pilot if someone can reconcile it reliably.

Check the shop floor’s connectivity and devices. If there are weak spots, decide whether updates can wait for signal, need an offline queue, or should go through a supervisor. Also decide what happens when a phone is shared and who can correct a mistaken entry. Test those cases rather than assuming every operator has a separate device and reliable Wi-Fi.

## Run the pilot against real exceptions

Pick one job family. Follow a normal job, a rework job and a partial shipment. Note how often supervisors have to ask for status, how many updates get typed twice, and whether dispatch can find the latest QC result without calling production. Compare the same measures before and after the pilot. If staff keep a second unofficial sheet, ask what the new record is missing before expanding the rollout.

If the team cannot agree on a job owner or what “ready” means, solve that first. The useful thing about a one-workflow pilot is that it exposes disagreements while they’re still cheap to fix.

For a real implementation example, see [VEDA, the factory quality and operations tool we built for Carxen](/work/veda). To scope your own first workflow, share one redacted job sheet and the handoff that causes the most chasing.`,
  },
  {
    slug: "catalogue-website-vs-online-store",
    title: "Catalogue website, online store or dealer portal? How to choose",
    seoTitle: "Catalogue Website vs Online Store vs Dealer Portal",
    seoDescription: "Choose a quote-led catalogue, an online store or a dealer portal based on how customers buy. Includes a practical test with three recent orders.",
    summary: "The right website follows how buyers choose, order and pay. Use three recent orders to decide whether you need enquiries, checkout, or a dealer portal.",
    readingMinutes: 4,
    accent: "engineering",
    tags: ["catalogue website","online store","dealer portal","B2B commerce"],
    ctaPath: "/contact?type=website",
    ctaLabel: "Discuss how your buyers order",
    relatedContentIds: [],
    kind: "journal",
    id: "journal-catalogue-website-vs-online-store",
    type: "perspective",
    byline: "PlotArmour Studio",
    visibility: "public",
    ownerId: "person-studio-lead",
    createdAt: "2026-12-07",
    updatedAt: "2026-12-07",
    publishedAt: "2026-12-07",
    canonicalPath: "/journal/catalogue-website-vs-online-store",
    body: `Choose a **quote-led catalogue** if staff must confirm the specification, quantity, delivery or price before accepting an order. Choose an **online store** if buyers can pick the right item and complete the transaction without that conversation. Choose a **dealer portal** when known buyers reorder under their own prices, terms or approval rules. The same business can use more than one path.

## When buyers need a quote

A catalogue is useful when you sell custom fabrication, equipment or trade quantities with order-specific pricing. Make product pages good enough to answer the questions buyers can settle themselves: dimensions, materials, compatible models, size range or installation needs. Then offer a request-for-quote form that carries the exact product into the enquiry.

Ask for the inputs your estimator actually uses: quantity, intended use, location and any drawings it needs to see. Don’t make buyers complete a long form if key details can be confirmed later. The lead should reach a named owner with the product context intact, not arrive as an unexplained “Please send details” message.

## When buyers can pay online

A store works best for products with clear variants and a price that holds through checkout. A buyer should be able to see availability, delivery terms and what happens if a return is needed before placing the order. Decide which system owns stock and how rejected payments, cancelled orders and returns will be handled before opening checkout.

Start with the products you can fulfil without manual confirmation. Keep a separate quote path for custom sizing, installation, unusual quantities or products with variable delivery costs. That is usually clearer than making every product look purchasable and then asking the customer to wait for a call.

## When repeat buyers need their own terms

A portal is useful when repeat customers need to reorder existing products, see their own price lists, submit a purchase order or track an account-specific order. Start with one repeat job, such as a dealer selecting styles and quantities from its approved range. Confirm where approval happens and what the sales team needs to see before stock is reserved.

Keep discovery public. A new prospect should be able to see what you sell without an account. Use sign-in for information or actions specific to the customer, such as negotiated terms, invoices and previous orders. If a dealer only needs a one-time application, build a dedicated application form before committing to a full portal.

## Test with three recent orders

- **A standard order:** could the buyer have chosen, paid and received a delivery estimate without staff intervention? If yes, that product is a good candidate for checkout.
- **A custom order:** write down every question your team asked before quoting. Which answers belong on the product page, and which need to be captured in the enquiry?
- **A repeat account order:** count what staff retyped, checked or approved. If the repeat process is predictable, it may be worth giving approved buyers that one action online.

Draw the simplest path that handles most of the real cases. Keep a clear route for exceptions. A buying flow is better when both the buyer and the team know who owns the next step.

[See how the PRO1ST Audio build separates browsing and configuration from dealer applications](/work/pro1st), or send us one standard, one custom and one repeat order to map the right starting point.`,
  },
  {
    kind: "journal",
    id: "journal-how-we-structure-a-new-venture",
    slug: "how-we-structure-a-new-venture",
    title: "How we structure a new venture",
    type: "studio-note",
    byline: "PlotArmour Studio",
    readingMinutes: 3,
    accent: "research",
    summary:
      "The seven stages every PlotArmour Studio venture passes through, the question each one answers, and the gate that decides whether it continues.",
    visibility: "public",
    ownerId: "person-studio-lead",
    createdAt: "2026-08-13",
    updatedAt: "2026-08-13",
    publishedAt: "2026-08-13",
    canonicalPath: "/journal/how-we-structure-a-new-venture",
    seoTitle: "How we structure a new venture",
    seoDescription:
      "The seven-stage method behind every PlotArmour Studio venture — the question each stage answers, its output, and the gate that decides whether it continues.",
    tags: ["method", "venture-building", "studio"],
    relatedContentIds: ["venture-convoke", "venture-keystone", "venture-verity", "venture-candor", "venture-battalion"],
    body: `Most people picture company-building as an idea followed by a build. In practice the
idea is the cheapest part. What decides whether a venture survives is the sequence of
questions asked before anyone writes production code — and, more importantly, who is
allowed to say no at each step.

Every venture inside the Studio moves through the same seven stages. Convoke, Keystone,
Verity, Candor, and Battalion are all somewhere on this path right now, and none of them
skipped a step to get there.

## The seven stages

- **Research** — is there a real, evidenced problem worth solving? Output is a problem
statement and an evidence log. Gate: evidence review.
- **Strategy** — what is the thesis, and where does this win? Output is a strategy brief,
a business model, and the measures we will judge it by.
- **Design** — what is the smallest system that proves the thesis? Output is a design
system, the key flows, and something testable.
- **Engineering** — can we build it reliably and operate it? Output is a working system,
an architecture map, and runbooks for the people who will run it.
- **Validation** — does it work in the real world, for real users? Output is evidence,
and a decision to launch or iterate.
- **Launch** — is it ready for people to depend on? Output is a live venture with a
public availability statement.
- **Scale** — how does it compound into a durable company? Output is a roadmap, a
decision log, and an operating company.

## Why the gates matter more than the stages

A stage list is easy to write and easy to ignore. What makes the sequence real is that
each one ends in a gate with a named owner: evidence review, thesis approval, design
review, readiness review, the validation gate, go / no-go, quarterly review. A venture
does not move because it feels like progress. It moves because the person accountable
for that gate says it can.

That is also why the stage badge on each venture page is not marketing. When a venture
reads **Validation**, it means the working system exists and is being tested against real
users — not that we hope it will be soon. When it reads **Build**, the engineering gate is
the next one it has to clear.

> The uncomfortable version of honesty is publishing the stage you are actually at,
> including when it has not moved in a while.

## What this means if you are joining us

If you come in through the internship or the fellowship, you join a venture at a specific
stage, and the work you are given is the work that stage needs. In Research that is
market maps and customer conversations. In Engineering it is shipping against an
architecture someone will operate after you. You will know which gate your work is
feeding, and who reviews it.

That is the whole method. It is not proprietary and it is not complicated — the
difficulty is applying it when a venture is going well and the temptation is to skip
ahead.`,
  },
];
