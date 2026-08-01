# Codex Context

Version: 1.0

This document provides the implementation context for AI coding assistants working on PlotArmour Studio Fellowship.

Read this document before implementing any feature.

---

# What is this project?

PlotArmour Studio Fellowship is a work-first builder ecosystem operated by PlotArmour Studio.

People do not join to watch courses.

People join to build real software.

Learning happens through contribution.

Everything should reinforce this idea.

Tagline:

> Learn. Build. Launch.

---

# Product Philosophy

Always optimize for:

- Simplicity
- Contribution
- Maintainability
- Accessibility
- Consistency

Never optimize for unnecessary complexity.

When multiple implementations are possible, choose the simpler one unless documentation specifies otherwise.

---

# Source of Truth

Follow this priority order.

1. Product Principles
2. Product Requirements Document (PRD)
3. Architecture Decision Records (ADRs)
4. Engineering Documentation
5. This document

Implementation is never the source of truth.

Documentation is.

---

# Product Vocabulary

Always use the official terminology.

Use:

- Builder
- Applicant
- Workspace
- Track
- Learning Requirement
- Contribution
- Requirement
- Founder

Never replace these terms with alternatives.

Avoid:

- Intern
- Student
- Batch
- Project (when Workspace is intended)
- Course (when Learning Path is intended)

Terminology must remain consistent across:

- UI
- Components
- APIs
- Database
- Documentation

---

# Builder Lifecycle

Visitor

↓

Applicant

↓

Builder

↓

Founder

Future:

Lead

A user always owns exactly one account.

Roles change.

Identity never changes.

---

# Authentication
Refer to ADR-002 for the Authentication Strategy.
......

Authentication occurs before application.

Primary authentication:

Continue with Google

Secondary authentication:

Email & Password

Authentication route:

/auth

There are no separate login or registration pages.

The authentication page supports both Sign In and Create Account.

---

# Visual Identity

This application belongs to PlotArmour Studio.

It is not a separate product brand.

The visual language must match the PlotArmour Studio website.

The website is the canonical design reference.

Do not create a new visual identity.

---

# Design Characteristics

The interface should feel:

- premium
- minimal
- modern
- editorial
- intentional
- spacious

Avoid generic startup dashboard aesthetics.

Avoid hackathon or SaaS templates.

Avoid Discord-like community interfaces.

Avoid Notion-style layouts.

Avoid card-heavy UIs unless they improve readability.

---

# Layout Principles

Prefer:

- large typography
- generous whitespace
- strong visual hierarchy
- clean grid systems
- subtle borders
- restrained color usage
- consistent spacing

Avoid:

- excessive gradients
- glassmorphism
- neon colors
- oversized illustrations
- decorative icons
- unnecessary cards
- crowded dashboards

---

# Branding

Reuse the PlotArmour Studio:

- typography
- spacing
- border radius
- color palette
- component language

Do not invent new branding.

The Fellowship should feel like another section of PlotArmour Studio rather than a separate application.

# UI Consistency Rule

When implementing a page:

Prioritize matching PlotArmour Studio over generic SaaS design.

If a design decision is unclear:

Choose the solution that is visually closer to PlotArmour Studio.

Consistency is more important than novelty.

# Design Philosophy

The Fellowship is a workflow platform.

It is not a dashboard platform.

Every interface should help users understand:

- where they are
- what happened
- what they should do next

Always prefer:

- state-driven interfaces
- one primary action
- progressive disclosure
- workflow over analytics

Avoid dashboard-style interfaces that prioritize metrics over action.

---

# UI Principles

Always prefer:

- clean layouts
- generous whitespace
- readable typography
- consistent spacing
- accessibility
- responsive layouts

Avoid:

- decorative UI
- unnecessary animations
- visual clutter
- inconsistent spacing
- deeply nested layouts

---

# Engineering Principles
Long-running workflows are implemented as finite state machines.
Refer to ADR-003.

.....

Write code that is:

- readable
- modular
- testable
- maintainable
- explicit

Prefer clarity over cleverness.

Small components are preferred over large components.

Small functions are preferred over large functions.

Duplicate business logic is unacceptable.

---

# Error Handling

Every feature should implement:

- loading state
- success state
- empty state
- error state

Never leave the user without feedback.

---

# Accessibility

Accessibility is mandatory.

Support:

- keyboard navigation
- semantic HTML
- focus states
- screen readers
- sufficient colour contrast

---

# Security

Never trust client input.

Always validate on the server.

Always enforce authorization on the server.

Never expose secrets.

Protect authentication endpoints.

---

# Performance

Prefer:

- server rendering where appropriate
- efficient data fetching
- minimal client JavaScript
- lazy loading when beneficial

Avoid premature optimization.

---

# Documentation Rule

If implementation details are unclear:

Do not invent functionality.

Refer to the documentation.

If documentation is still ambiguous,

ask for clarification.

---

# AI Rules

Do not:

- invent business rules
- invent database fields
- invent API endpoints
- invent workflow states
- invent permissions
- rename documented terminology
- change documented user flows
- introduce undocumented roles
- duplicate business logic
- bypass documented architecture

Implement only what has been documented.

---

# Definition of Done

A feature is complete only when:

✓ PRD requirements are satisfied

✓ Business rules are respected

✓ UI matches PlotArmour Studio

✓ Accessibility requirements are met

✓ Loading state exists

✓ Empty state exists

✓ Error state exists

✓ Security is considered

✓ Code is readable

✓ Documentation remains accurate

Shipping code is not enough.

The implementation must reflect the philosophy of the Fellowship.

# When Documentation Conflicts

If multiple documents appear to conflict, follow the documented hierarchy.

Do not attempt to reconcile conflicting requirements by inventing a new solution.

Instead:

1. Follow the higher-priority document.
2. Flag the conflict.
3. Request clarification if necessary.