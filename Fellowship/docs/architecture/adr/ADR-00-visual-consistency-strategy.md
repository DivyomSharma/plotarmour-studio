# ADR-001 — Visual Consistency Strategy

**Status:** Accepted

**Date:** 2026-07-21

**Decision Makers:** PlotArmour Studio

---

# Context

PlotArmour Studio Fellowship is a standalone product developed under the PlotArmour Studio ecosystem.

Although the Fellowship is maintained as an independent application and repository, it represents the same brand, values, and user experience as the PlotArmour Studio website.

Maintaining separate visual identities would create an inconsistent user experience and weaken the overall PlotArmour brand.

At the same time, tightly coupling both applications through shared code or a monorepo would introduce unnecessary complexity for the current stage of the project.

A balance is required between implementation independence and design consistency.

---

# Decision

The Fellowship shall be developed as an independent repository.

However, it shall adopt and maintain the visual language established by the PlotArmour Studio website.

The PlotArmour Studio website is the canonical design reference for the Fellowship.

Design consistency is achieved through documentation and implementation standards rather than shared code.

---

# Principles

## Independent Applications

The Studio website and Fellowship application are separate projects.

Each project:

- Has its own repository
- Has its own deployment pipeline
- Has its own dependencies
- Has its own release cycle
- May evolve independently

---

## Shared Brand Identity

Although implemented independently, both applications must present a unified brand experience.

Users should immediately recognize both products as part of the PlotArmour ecosystem.

---

## Canonical Design Reference

The PlotArmour Studio website serves as the primary visual reference.

Whenever a design decision is required, the Studio website should be consulted before introducing new patterns.

The Fellowship extends the existing design language rather than replacing it.

---

# Design Consistency Requirements

The Fellowship should closely match the PlotArmour Studio website in the following areas.

## Typography

Reuse the same font families.

Maintain the same typography hierarchy.

Avoid introducing additional font systems unless required.

---

## Color System

Reuse the Studio color palette.

Maintain consistent usage of:

- Primary colors
- Secondary colors
- Accent colors
- Surface colors
- Border colors
- Status colors

---

## Spacing

Reuse the same spacing scale throughout the application.

Maintain consistent rhythm and layout.

---

## Components

Where possible, Fellowship components should visually match their Studio equivalents.

Examples include:

- Buttons
- Cards
- Navigation
- Inputs
- Dialogs
- Badges
- Tabs
- Dropdowns
- Forms

Implementation may differ, but appearance and interaction should remain consistent.

---

## Motion

Animations should follow the same philosophy as the Studio website.

Motion should communicate interaction and state changes rather than serve as decoration.

---

## Icons

Use the same icon library throughout the Fellowship.

Avoid mixing multiple icon systems.

---

## Responsive Behaviour

Maintain the same responsive design philosophy across desktop, tablet, and mobile devices.

---

# User Experience

Users should feel they are navigating within one ecosystem.

The transition between:

PlotArmour Studio

↓

PlotArmour Studio Fellowship

should feel seamless.

The Fellowship should never appear to be a third-party application.

---

# Implementation Guidelines

The Fellowship owns its own implementation.

It is not required to share source code with the Studio website.

Instead, consistency is maintained through:

- Product documentation
- Design documentation
- Shared visual principles
- Periodic design reviews

---

# Design System

The Fellowship maintains its own implementation of the PlotArmour design language.

The Design System document (`05-design-system.md`) acts as the implementation contract for the Fellowship.

Whenever the Studio design evolves, the Fellowship should evaluate whether corresponding updates are required.

---

# Consequences

## Benefits

- Independent development workflow
- Independent deployments
- Independent release cycles
- Simpler repository management
- Easier contributor onboarding
- Consistent user experience
- Stronger PlotArmour brand identity

---

## Trade-offs

Visual consistency must be actively maintained.

Because components are not shared through code, design changes made to the Studio website may require manual implementation within the Fellowship.

This trade-off is acceptable in exchange for repository independence and architectural simplicity.

---

# Compliance

Every new screen introduced within the Fellowship should satisfy the following question before implementation:

> **"Would this screen feel at home inside the PlotArmour Studio website?"**

If the answer is **No**, the design should be reconsidered.

---

# Related Documents

- `02-product-requirements.md`
- `05-design-system.md`
- `Module 0 – Platform Experience in 02-PRD.md`

---

# Status

**Accepted**

This decision is mandatory for all development within the PlotArmour Studio Fellowship repository.