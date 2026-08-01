# Engineering Guide

## Purpose

This document establishes the engineering standards for the PlotArmour Studio Fellowship platform.

It defines how software should be implemented after product and architectural decisions have been documented.

Implementation should always follow:

Product Principles

↓

PRD

↓

Architecture

↓

Engineering Guide

---

# Engineering Principles

## Documentation First

No feature should be implemented before its behavior has been documented.

Documentation is the source of truth.

---

## Build the Simplest Thing

Prefer the simplest implementation that satisfies the documented requirements.

Avoid unnecessary abstraction.

---

## Domain Ownership

Business logic belongs inside its owning domain.

Avoid placing business rules in UI components.

---

## Consistency

Equivalent problems should have equivalent solutions.

Reuse patterns before creating new ones.

---

## Explicitness

Code should be obvious.

Prefer readability over cleverness.

---

## Incremental Design

Optimize for change.

Small improvements are preferred over large rewrites.

---

# Project Organization

The project should be organized around business domains rather than technical categories.

Examples:

- Authentication
- Applications
- Builders
- Workspaces
- Tasks
- Learning
- Contributions

Each domain should remain as independent as practical.

---

# Development Workflow

Every feature should follow this process.

1. Product requirement exists.
2. Architecture supports the feature.
3. Implementation plan includes the work.
4. Development begins.
5. Tests are written.
6. Documentation is updated.

---

# Coding Standards

Developers should:

- Write readable code.
- Prefer composition over duplication.
- Use descriptive names.
- Keep functions focused.
- Remove dead code.
- Avoid premature optimization.

Code should communicate intent.

---

# Domain Implementation

Each domain should own:

- Business rules
- Validation
- Workflows
- Public interfaces

Avoid leaking implementation details across domains.

---

# Error Handling

Errors should:

- Be predictable.
- Be actionable.
- Never expose sensitive information.
- Be logged appropriately.

User-facing messages should explain what happened and what can be done next.

---

# Logging

Log:

- Significant state transitions.
- Administrative actions.
- Authentication events.
- Unexpected failures.

Avoid logging sensitive information.

---

# Security

Follow the principle of least privilege.

Validate all external input.

Protect sensitive operations.

Audit administrative actions.

---

# Testing

Testing should prioritize:

- Business rules
- Workflow transitions
- Permission enforcement
- Critical user journeys

Implementation details should not be the primary focus of tests.

---

# Git Strategy

Development should use:

Feature Branch

↓

Pull Request

↓

Review

↓

Merge

Every merge should leave the main branch in a deployable state.

---

# Documentation Rules

Documentation should be updated whenever product behavior changes.

If implementation differs from documentation, update the documentation or correct the implementation.

Documentation debt should not accumulate.

---

# Code Review Checklist

Before approving a change, verify:

- Product requirements are satisfied.
- Architecture principles are respected.
- Engineering standards are followed.
- Tests are included.
- Documentation is updated.
- No unnecessary complexity has been introduced.