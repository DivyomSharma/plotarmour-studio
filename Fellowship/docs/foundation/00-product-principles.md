# 00 – Product Principles

**Project:** PlotArmour Studio Fellowship

**Version:** 1.0 (Locked)

**Status:** Approved

**Last Updated:** 21 July 2026

---

# Purpose

This document defines the immutable principles that govern the design, architecture, development, and evolution of the PlotArmour Studio Fellowship platform.

These principles exist to ensure consistency across product, engineering, design, operations, and future iterations of the platform.

Every future document in this repository inherits these principles.

If any implementation, feature, or proposal conflicts with this document, this document takes precedence.

---

# Core Mission

> Build companies, not just software.

The Fellowship exists to develop future builders by enabling them to contribute to real companies through meaningful work.

The platform is not designed to simulate professional experience.

It exists to create it.

---

# Product Philosophy

The Fellowship is not an internship management system.

It is a builder ecosystem.

Everything within the platform should encourage ownership, collaboration, continuous learning, and real-world contribution.

Builders should leave with demonstrable experience, meaningful work, and lasting professional growth.

---

# Principle 1 — PlotArmour Studio First

PlotArmour Studio is the parent product.

The Fellowship is a dedicated product within the PlotArmour Studio ecosystem.

The Fellowship is accessed through:

```
studio.plotarmour.xyz/fellowship
```

Although architected as an independent application, it remains part of the same ecosystem and must never be treated as a separate brand.

---

# Principle 2 — Shared Design Language

The Fellowship platform must maintain complete visual consistency with the PlotArmour Studio website.

The Fellowship should reuse the existing Studio design language wherever possible, including:

- Typography
- Color palette
- Layout system
- Components
- Icons
- Motion and animations
- Spacing
- Responsive behavior
- Accessibility standards

Users should feel they are navigating deeper into PlotArmour Studio—not leaving it.

The PlotArmour Studio website serves as the canonical design reference for the Fellowship application.

---

# Principle 3 — Build Companies

The Fellowship exists to help build real companies.

Every task, contribution, discussion, and deliverable should move an actual PlotArmour initiative forward.

Builders should never spend time on fictional products or placeholder assignments.

---

# Principle 4 — Work Before Learning

The Fellowship follows a work-first philosophy.

Builders begin contributing to Workspaces as early as possible.

Learning supports contribution.

Contribution does not wait for learning.

The only mandatory learning required before Workspace access is the onboarding curriculum.

---

# Principle 5 — Curated Learning

PlotArmour Studio does not aim to replace existing educational platforms.

Instead, the Fellowship curates high-quality learning resources from trusted providers.

Examples include:

- GitHub Skills
- Microsoft Learn
- Google
- HubSpot Academy
- Figma
- Hugging Face
- Cloud providers
- Other approved industry resources

These resources become mandatory Fellowship requirements where appropriate.

---

# Principle 6 — Onboarding

Every accepted Builder completes a standardized onboarding process before joining a Workspace.

The onboarding process includes:

- Account setup
- Community onboarding
- GitHub fundamentals
- Contributor guidelines
- Builder handbook
- Code of conduct
- Contributor agreement

Only after onboarding is complete may Workspace access be granted.

---

# Principle 7 — Workspaces

All meaningful work occurs inside Workspaces.

The platform intentionally uses the term **Workspace** instead of **Project**.

A Workspace represents a real PlotArmour initiative.

Examples include:

- VERITY Workspace
- VEDA Workspace
- Keystone Workspace
- Convoke Workspace

Each Workspace may contain:

- Repositories
- Documentation
- Issues
- Resources
- Announcements
- Contributors
- Leads

Future PlotArmour initiatives may introduce additional Workspaces without changing the underlying architecture.

---

# Principle 8 — Builder Identity

Accepted applicants are known as **Builders**.

The Fellowship avoids terminology associated with traditional internships.

Preferred terminology includes:

- Builder
- Builder Dashboard
- Builder Workspace
- Builder Profile
- Builder Community
- Builder Journey (reserved for future implementation)

The platform should reinforce ownership rather than employment hierarchy.

---

# Principle 9 — Authentication

Authentication is required before submitting an application.

Each user maintains a single account throughout their lifecycle.

The lifecycle is:

Visitor

↓

Applicant

↓

Builder

↓

Alumni (future)

No secondary registration should be required after acceptance.

Roles change.

Accounts do not.

---

# Principle 10 — Continuous Applications

Applications remain open year-round.

The Fellowship is an active program rather than a cohort-based program.

Applicants move independently through the review pipeline.

The platform should never assume synchronized intake periods.

---

# Principle 11 — Transparent Progress

Applicants should always understand where they are within the application process.

Builders should always understand their current responsibilities and graduation requirements.

The platform should avoid hidden workflows.

Every status should have a clear explanation.

---

# Principle 12 — Contribution Over Activity

Contribution measures meaningful impact.

Time spent does not equal contribution.

Contribution may include:

- Pull Requests
- Reviews
- Issues completed
- Workspace activity
- XP
- Learning requirements completed

Quality should always outweigh quantity.

The platform should discourage artificial metric inflation.

---

# Principle 13 — GitHub First

GitHub is the primary engineering collaboration platform.

Engineering contributions should flow through GitHub wherever possible.

GitHub remains the source of truth for:

- Code
- Pull Requests
- Reviews
- Repository activity

The Fellowship platform complements GitHub rather than replacing it.

---

# Principle 14 — Learning Requirements

Learning exists to support contribution.

Builders complete mandatory external learning requirements alongside Fellowship work.

Only GitHub fundamentals form part of mandatory onboarding.

All remaining learning requirements are completed during the Fellowship.

Learning requirements influence graduation but should not unnecessarily delay meaningful contribution.

---

# Principle 15 — Community

The Fellowship community exists outside the application.

Official communication channels are:

- Discord
- WhatsApp

The platform should integrate with these communities rather than attempt to replace them.

---

# Principle 16 — Privacy

Builder data is private by default.

Public visibility is limited to optional achievements such as:

- Certificates
- Milestones (future)
- Public Builder profile (future)

Personal dashboards, progress, and application information remain private.

---

# Principle 17 — Leadership

The Fellowship follows a simple operational hierarchy.

Founder

↓

Lead

↓

Applicant / Builder

The Founder and Core Team retain authority over:

- Reviews
- Promotions
- Recommendations
- Graduation
- Core Team invitations

---

# Principle 18 — Recommendations and Certification

Certificates and recommendation letters are earned through demonstrated contribution.

Completion alone does not guarantee recognition.

Graduation requires:

- Meaningful contribution
- Required learning completion
- Positive review by leadership

---

# Principle 19 — Public Experience

Visitors should be able to fully understand the Fellowship before applying.

Public users can browse:

- Mission
- Vision
- Tracks
- Learning Paths
- Workspaces
- Community
- FAQs

Authentication is only required when beginning the application process.

---

# Principle 20 — MVP Philosophy

Version One optimizes for operating a successful Fellowship inside PlotArmour Studio.

Features supporting multiple organizations, white-label deployments, or SaaS offerings are intentionally excluded from the MVP.

The platform should solve today's operational needs without compromising future scalability.

---

# Principle 21 — Single Source of Truth

This repository is the authoritative source for all product decisions.

Every subsequent document—including Product Requirements, Information Architecture, Technical Requirements, Database Schema, APIs, and Implementation Plans—must align with these principles.

Changes to these principles require deliberate review and version updates.

Ad hoc deviations are not permitted.

---

# Product Identity

**Product Name**

PlotArmour Studio Fellowship

**Tagline**

Learn. Build. Launch.

**Brand Philosophy**

Don't just build software.

Build companies.

---

The Fellowship is designed as a workflow platform. Every interface should guide users toward completing meaningful work rather than simply presenting information.

# Version History

| Version | Status | Notes |
|----------|--------|-------|
| 1.0 | Locked | Initial approved product principles. |