import type { JournalPost } from "../types";

/**
 * Journal posts. Every entry here is real, dated, and written by the Studio —
 * an empty journal is a better signal than a padded one, so placeholders never
 * ship (PRD §2). Newest first is enforced by the repository, not by this order.
 */

export const JOURNAL: JournalPost[] = [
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
