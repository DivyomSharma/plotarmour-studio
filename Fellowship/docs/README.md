# PlotArmour Studio Fellowship

> **Learn. Build. Launch.**

The PlotArmour Studio Fellowship is a work-first builder ecosystem designed to help aspiring professionals gain practical experience by contributing to real products within PlotArmour Studio.

Unlike traditional learning platforms, the Fellowship emphasizes contribution before instruction. Builders learn through meaningful work, guided by experienced mentors and supported by curated learning resources.

---

# Documentation

Project documentation is organized into the following sections.

```
docs/
│
├── foundation/
├── product/
├── architecture/
├── engineering/
└── ai/
```

Each section serves a distinct purpose.

---

## Foundation

Defines why the Fellowship exists.

Includes:

- Manifesto
- Product Principles
- Vision
- Product Glossary

These documents establish the philosophy and vocabulary used throughout the project.

---

## Product

Defines what is being built.

Includes:

- Product Requirements Document (PRD)
- Information Architecture
- User Flows
- Content Library

The PRD is the primary source of truth for product behavior.

---

## Architecture

Defines how the platform is structured.

Includes:

- System Architecture
- Architecture Decision Records (ADRs)

Architecture documents describe implementation strategy without replacing product requirements.

---

## Engineering

Defines implementation standards.

Includes:

- Engineering Guide
- Implementation Plan

These documents establish coding conventions, project structure, and delivery phases.

---

## AI

Provides implementation context for AI-assisted development.

The Codex Context document summarizes project conventions and references the authoritative documentation.

---

# Documentation Hierarchy

When documentation conflicts, the following precedence applies.

1. Product Principles
2. Product Requirements Document
3. Architecture Decision Records
4. Architecture Documentation
5. Engineering Documentation
6. AI Context

Implementation must follow documentation.

Documentation is the source of truth.

---

# Product Overview

The Fellowship follows a work-first model.

```
Visitor
    ↓
Authentication
    ↓
Application
    ↓
Applicant
    ↓
Builder Onboarding
    ↓
Builder
    ↓
Workspace
    ↓
Contribution
    ↓
Graduation
```

Builders gain experience by contributing to real products rather than completing isolated courses.

---

# Core Principles

The Fellowship is built around the following principles.

- Work before learning.
- Contribution over completion.
- Workflow over dashboards.
- Simplicity over complexity.
- Documentation before implementation.
- Consistency across the platform.

---

# Repository Structure

```
docs/
src/
public/
```

Documentation should evolve before implementation.

Major architectural or product decisions should be documented before development begins.

---

# Contributing

Before implementing new functionality:

1. Review the Product Principles.
2. Review the PRD.
3. Check existing ADRs.
4. Follow the Engineering Guide.
5. Update documentation when behavior changes.

---

# Status

Current Phase

Product Definition

Next Phase

Architecture & Engineering Planning

Also done