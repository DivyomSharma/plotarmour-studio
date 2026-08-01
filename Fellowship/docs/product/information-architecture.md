# Information Architecture

## Purpose

This document defines the high-level organization of the PlotArmour Studio Fellowship platform.

It describes how information and functionality are grouped for different user roles.

The Information Architecture focuses on navigation and user experience rather than implementation details.

---

# Navigation Philosophy

The platform follows a role-based navigation model.

Users should only see areas relevant to their current role.

Navigation should prioritize the user's current workflow rather than exposing every available feature.

The platform follows the design principle:

> One primary action. One clear next step.

---

# Platform Areas

The platform consists of four primary areas.

```
Public

Applicant

Builder

Founder
```

Each area provides a progressively richer experience as users advance through the Fellowship.

---

# Public Area

Purpose

Introduce the Fellowship and guide visitors toward applying.

Sections

- Home
- About
- Tracks
- Workspaces
- Community
- FAQ
- Authentication

Primary Action

Apply to the Fellowship

---

# Applicant Area

Purpose

Support applicants throughout the application process.

Sections

- Overview
- Application
- Progress
- Profile
- Notifications
- Settings

Primary Question

What should I do next?

---

# Builder Area

Purpose

Provide Builders with everything required to contribute effectively.

Sections

- Overview
- Workspaces
- Tasks
- Learning
- Contributions
- Profile
- Notifications
- Settings

Primary Question

What should I work on next?

---

# Founder Area

Purpose

Provide operational oversight for the Fellowship.

Sections

- Dashboard
- Applications
- Builders
- Workspaces
- Tasks
- Learning
- Reports
- Platform Settings

Primary Question

What requires my attention?

---

# Shared Areas

Some functionality is shared across multiple roles.

Examples include:

- Authentication
- Profile
- Notifications
- Settings

The experience should remain consistent regardless of role.

---

# Navigation Hierarchy

```
Platform

├── Public
│
├── Applicant
│
├── Builder
│
└── Founder
```

Each platform area contains its own focused navigation.

Users should not navigate directly between unrelated areas.

Role changes should transition users automatically.

---

# Progression Model

```
Visitor

↓

Applicant

↓

Builder

↓

Founder
```

The information architecture expands as users gain responsibilities.

New functionality should appear only when it becomes relevant.

---

# Design Principles

The Information Architecture follows these principles.

- Workflow over dashboards.
- Progressive disclosure.
- Role-based navigation.
- Consistent terminology.
- One primary action.
- Minimal cognitive load.

These principles are defined in the Product Principles and PRD.

---

# Future Expansion

The architecture should support future additions without restructuring existing navigation.

Examples include:

- Alumni Area
- Mentor Area
- AI Assistant
- Mobile Experience

New areas should integrate naturally into the existing navigation model.