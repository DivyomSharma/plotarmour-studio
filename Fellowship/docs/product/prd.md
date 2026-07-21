# 02 – Product Requirements Document (PRD)

**Project:** PlotArmour Studio Fellowship

**Version:** 1.0 (In Progress)

**Status:** Draft

## Foundation

- Executive Summary
- Goals
- Non Goals
- Stakeholders
- User Roles
- User Lifecycle
- Success Metrics

---

## Platform

Module 0 — Platform Experience

---

## Public Experience

Module 1 — Public Website

Module 2 — Authentication

---

## Applicant Journey

Module 3 — Application System

Module 4 — Applicant Portal

---

## Builder Journey

Module 5 — Builder Onboarding

Module 6 — Builder Portal

Module 7 — Workspace System

Module 8 - Task Managament

Module 9 — Learning System

Module 10 — Contribution System

---

## Administration

Module 11 — Founder Portal

Module 12 — Notifications

Module 13 — Certificates

Module 14 — Platform Administration

---

## Platform

Permissions

Business Rules

Non-Functional Requirements

Acceptance Criteria

MVP Scope

Future Scope

---

# 1. Executive Summary

## Overview

PlotArmour Studio Fellowship is a work-first builder ecosystem designed to enable individuals to contribute to real PlotArmour Studio initiatives while continuously learning through curated external resources.

Unlike traditional internship management systems or Learning Management Systems (LMS), the Fellowship combines application management, builder onboarding, contribution tracking, workspace collaboration, learning requirements, and operational management into a unified platform.

The Fellowship operates under PlotArmour Studio and serves as the primary pipeline for discovering, developing, and retaining future contributors.

The platform supports the complete lifecycle of a Builder from application through graduation.

---

## Product Objectives

The platform should enable PlotArmour Studio to:

- Discover talented builders.
- Evaluate applicants.
- Onboard selected Builders.
- Assign Builders to Workspaces.
- Track meaningful contribution.
- Manage learning requirements.
- Coordinate communication.
- Recognize successful Builders.
- Build long-term relationships with contributors.

---

## Primary Users

The platform serves three primary user groups.

### Visitors

People exploring the Fellowship.

Goals:

- Understand PlotArmour.
- Learn about opportunities.
- Explore Tracks.
- Decide whether to apply.

---

### Applicants

Users who have created an account and submitted an application.

Goals:

- Complete application.
- Track application progress.
- Attend interview.
- Receive decision.

---

### Builders

Accepted Applicants.

Goals:

- Complete onboarding.
- Join Workspaces.
- Contribute.
- Complete learning requirements.
- Graduate successfully.

---

### Internal Leadership

Founder and Core Team.

Goals:

- Review applications.
- Conduct interviews.
- Manage Builders.
- Review contribution.
- Award recognition.

---

# 2. Product Goals

The Fellowship platform exists to achieve the following goals.

## Goal 1

Replace disconnected tools with a unified builder platform.

---

## Goal 2

Provide a transparent application experience.

---

## Goal 3

Reduce operational overhead for PlotArmour leadership.

---

## Goal 4

Encourage meaningful contribution over passive participation.

---

## Goal 5

Create long-term relationships with outstanding Builders.

---

## Goal 6

Maintain consistency across every PlotArmour initiative.

---

# 3. Non Goals

The MVP intentionally excludes the following.

## Multi-tenant organizations

The platform only supports PlotArmour Studio.

---

## Internal course creation

The Fellowship does not create proprietary learning content.

---

## Internal Git hosting

GitHub remains the engineering platform.

---

## Chat platform

Discord and WhatsApp remain primary communication tools.

---

## Payroll

The Fellowship platform does not manage payments.

---

## HR Management

The platform is not an HRMS.

---

## Attendance Tracking

Attendance is not considered a measure of contribution.

---

## Time Tracking

Builders are evaluated on outcomes rather than hours worked.

---

# 4. Stakeholders

## Founder

Owns strategic direction.

Approves recommendations.

Approves graduation.

Owns Fellowship operations.

---

## Core Team

Supports Founder.

Reviews applications.

Mentors Builders.

Reviews contributions.

---

## Builders

Primary users.

Contribute across Workspaces.

---

## Applicants

Pipeline into the Fellowship.

---

## Visitors

Potential future Applicants.

---

# 5. User Roles

The platform currently defines three operational roles.

---

## Visitor

Authentication Required:

No

Permissions:

- Browse public website
- View Tracks
- View Workspaces
- Read FAQ
- View Academy

Restrictions:

Cannot apply.

Cannot track applications.

Cannot access Builder Portal.

---

## Applicant

Authentication Required:

Yes

Permissions:

- Submit application
- Update application before submission (optional, depending on implementation)
- View application tracker
- Receive interview updates
- Update profile

Restrictions:

Cannot access Workspaces.

Cannot view Builder resources.

Cannot access internal dashboards.

---

## Builder

Authentication Required:

Yes

Permissions:

- Access Builder Portal
- View Dashboard
- Join Workspaces
- View Requirements
- Submit contributions
- Connect GitHub
- Track Contribution
- View announcements
- Update Builder Profile

Restrictions:

Cannot access administrative functions.

---

## Founder

Full platform access.

May:

- Review applicants
- Schedule interviews
- Accept / Reject
- Manage Builders
- Assign Workspaces
- Award certificates
- Manage Requirements
- Manage Tracks
- Manage Workspaces
- Manage announcements

---

# 6. User Lifecycle

The Fellowship follows a single lifecycle.

```

Visitor

↓

Create Account

↓

Applicant

↓

Complete Application

↓

Application Submitted

↓

Application Tracker

↓

Interview

↓

Accepted

↓

Builder

↓

Onboarding

↓

Workspace Assignment

↓

Contribution

↓

Graduation

```

The account remains the same throughout the lifecycle.

Only permissions change.

---

# 7. Success Metrics

The Fellowship should be evaluated using measurable outcomes.

Examples include:

- Number of applications
- Interview conversion rate
- Acceptance rate
- Active Builders
- Workspace contributions
- Pull Requests merged
- Learning requirement completion
- Graduation rate
- Builder retention
- Core Team conversion

Platform metrics should prioritize meaningful contribution over vanity metrics.

# 8. Functional Requirements

The following sections define the functional behavior of every major module within the PlotArmour Studio Fellowship platform.

Each module should be considered independently while maintaining consistency with the Product Principles.

# Module 0 — Platform Experience

## Purpose

The PlotArmour Studio Fellowship platform is an extension of the PlotArmour Studio ecosystem.

Although technically implemented as an independent application under:

studio.plotarmour.xyz/fellowship

it should always feel like a natural continuation of the PlotArmour Studio website.

Users should experience a seamless transition between the public Studio website and the Fellowship platform.

The product should never appear as a disconnected dashboard or third-party application.

---

# Design Philosophy

The Fellowship platform inherits the PlotArmour Studio design language.

The existing Studio website serves as the canonical reference for:

- Visual identity
- User experience
- Motion
- Layout
- Typography
- Components

When introducing new UI components, they should feel as though they belong in the Studio website.

The Fellowship expands the design system.

It does not replace it.

---

# Visual Consistency

The following should remain consistent with PlotArmour Studio.

## Typography

Reuse the same font families.

Maintain the same hierarchy.

Avoid introducing additional font systems.

---

## Colors

Reuse the existing Studio palette.

Primary

Secondary

Accent

Background

Surface

Borders

Status colors

should all originate from the Studio design system.

---

## Spacing

Maintain the same spacing scale.

Examples

4

8

12

16

24

32

48

64

Do not introduce competing spacing systems.

---

## Components

Reuse existing components wherever possible.

Examples

Buttons

Cards

Navigation

Badges

Inputs

Dialogs

Dropdowns

Tags

Chips

Loading indicators

Skeletons

---

## Motion

Motion should remain subtle.

Animations should communicate state changes rather than decoration.

Use consistent easing.

Consistent durations.

Avoid excessive motion.

---

## Icons

Reuse the same icon library used throughout PlotArmour Studio.

Avoid mixing icon sets.

---

## Responsive Behaviour

Desktop-first.

Fully responsive.

No functionality should depend on viewport size.

---

# Navigation

Navigation should feel identical across Studio and Fellowship.

The transition between

Studio

↓

Fellowship

should feel continuous.

Users should never question whether they are still inside PlotArmour Studio.

---

# Authentication Experience

Authentication should feel integrated into the platform.

Examples

Visitor

↓

Clicks Apply

↓

Authentication

↓

Returns directly into the Fellowship

The user should never feel redirected through unrelated authentication pages.

---

# Loading Experience

Every page should support:

- Skeleton loaders
- Optimistic transitions where appropriate
- Smooth page transitions
- Progressive rendering

Avoid blank screens.

---

# Error Experience

Errors should be calm.

Professional.

Actionable.

Examples

"Unable to load Workspaces."

instead of

"500 Internal Server Error"

Every error should provide:

• What happened

• Why

• What the user can do next

---

# Empty States

Every empty state should guide the user.

Examples

No Workspaces yet.

↓

You'll receive your first Workspace after onboarding.

---

No application submitted.

↓

Start your application to begin your Builder Journey.

Empty states should educate.

Not simply report absence.

---

# Notifications

Notifications should be minimal.

Only meaningful events should generate notifications.

Examples

Application received

Interview scheduled

Application accepted

Workspace assigned

Requirement completed

Certificate issued

Avoid notification fatigue.

---

# Performance

The platform should feel lightweight.

Target

Initial load under 2 seconds on broadband.

Navigation should feel instantaneous after initial load.

---

# Accessibility

Minimum WCAG AA.

Keyboard navigation.

Screen reader compatibility.

Visible focus states.

Semantic HTML.

Accessible color contrast.

---

# Platform Tone

The platform should sound:

Professional.

Friendly.

Confident.

Builder-focused.

Never corporate.

Never academic.

Never bureaucratic.

Avoid phrases like:

"Candidate ID"

"HR"

"Employee"

"Training"

Prefer:

Builder

Workspace

Contribution

Requirements

Learn

Build

Launch

---

# User Experience Principles

Every screen should answer three questions immediately.

## Where am I?

Current page.

---

## What should I do?

Primary action.

---

## What happens next?

Expected outcome.

No screen should leave the user uncertain.

---

# Design Rule

When designing any new screen, ask:

"Would this screen feel at home inside PlotArmour Studio?"

If the answer is no,

the design should be reconsidered.

---

# Engineering Rule

The Fellowship should consume the PlotArmour Studio design system rather than creating an independent one.

Shared components should be reused whenever technically possible.

Duplication should be avoided.

Future changes to the Studio design language should naturally propagate into the Fellowship.

---

# Acceptance Criteria

✓ Fellowship feels like another section of PlotArmour Studio.

✓ Shared component library is used.

✓ Shared typography.

✓ Shared spacing.

✓ Shared color palette.

✓ Shared interaction patterns.

✓ Shared navigation philosophy.

✓ Users perceive one ecosystem rather than two separate products.

# Design Philosophy (Locked)

The Fellowship is designed as a workflow platform.

It is not a dashboard platform.

Every interface should help users understand their current state and complete meaningful work.

Whenever a design decision is uncertain, prioritize workflow over information density.

---

## Principle 1 — State-Driven Interfaces

Major interfaces should derive directly from the state of the underlying business entity.

Examples include:

- Applications
- Builder Onboarding
- Learning Requirements
- Workspace Membership
- Certificates

The interface should adapt automatically as the underlying state changes.

---

## Principle 2 — One Primary Action

Every screen should have one obvious primary action.

Examples:

Visitor

→ Apply Now

Applicant

→ Continue Application

Builder

→ Continue Contribution

Founder

→ Review Applications

Secondary actions should never compete with the primary action.

---

## Principle 3 — Progressive Disclosure

Only expose information required for the user's current task.

Reveal future functionality only when it becomes relevant.

---

## Principle 4 — Context Before Navigation

Every page should immediately answer:

- Where am I?
- What happened?
- What should I do next?

Users should never need to explore the interface to understand their current situation.

---

## Principle 5 — Action Over Analytics

Display information only when it helps users take action.

Avoid decorative metrics and dashboard widgets.

Information should support decisions.

---

## Principle 6 — Minimize Cognitive Load

Reduce unnecessary clicks.

Reduce unnecessary decisions.

Reduce unnecessary forms.

The interface should remain calm and focused.

---

## Principle 7 — Consistency

Equivalent interactions should behave identically throughout the platform.

Buttons.

Forms.

Status indicators.

Dialogs.

Notifications.

Loading states.

Navigation.

---

## Principle 8 — Explain State Changes

Whenever the system changes state, explain why.

Examples:

Application Submitted

Interview Scheduled

Builder Accepted

Certificate Issued

Users should never be surprised by system behaviour.

---

## Principle 9 — Empty States Are Part of the Product

Every empty state should encourage meaningful progress.

Example:

You haven't started your Fellowship application.

[ Start Application ]

Avoid dead ends.

---

## Principle 10 — Every Screen Answers One Question

Every screen should answer one primary question.

Visitor

Should I join?

Applicant

What should I do next?

Builder

What should I contribute today?

Founder

What requires my attention?

If a screen cannot answer its primary question clearly, redesign it.

# Module 1 — Public Website

## Purpose

The Public Website is the primary entry point into the Fellowship.

Its objective is not simply to inform visitors, but to convince high-quality builders that PlotArmour Studio is a place worth contributing to.

The website should communicate trust, ambition, transparency, and professionalism.

---

## Goals

The Public Website should:

- Introduce PlotArmour Studio.
- Explain the Fellowship.
- Showcase opportunities.
- Explain Builder Tracks.
- Explain Workspaces.
- Explain the application process.
- Encourage qualified visitors to apply.
- Maintain visual consistency with PlotArmour Studio.

---

## Target Users

- Visitors
- Potential Applicants
- Universities
- Future collaborators
- Community members

---

## Information Architecture

The Public Website contains the following primary sections.

```
Landing

↓

Why Join

↓

Builder Tracks

↓

Workspaces

↓

Academy

↓

Community

↓

FAQ

↓

Apply
```

Authentication is not required for browsing.

Authentication becomes mandatory when the visitor begins the application process.

---

# Landing Section

## Purpose

Create a strong first impression.

Communicate the mission within seconds.

---

## Content

Should contain:

- PlotArmour Studio Fellowship logo
- Hero headline
- Short description
- Primary CTA
- Secondary CTA
- Background illustration or animation

---

## Hero Copy

Title

> PlotArmour Studio Fellowship

Tagline

> Learn. Build. Launch.

Supporting Text

A concise explanation introducing the Fellowship.

Primary CTA

Apply Now

Secondary CTA

Explore Tracks

Brand Philosophy

> Don't just build software.
>
> Build companies.

---

## Functional Requirements

Visitor can:

- Scroll
- Navigate
- Apply
- Learn more

---

# Why Join Section

## Purpose

Answer the visitor's biggest question.

"Why should I join PlotArmour?"

---

## Benefits

The page should communicate benefits such as:

- Build real startup products
- Learn from industry resources
- Work alongside founders
- Public GitHub contributions
- Portfolio building
- Recommendation opportunities
- Real-world experience
- Long-term opportunities

---

## UI Requirements

Cards or timeline.

Icons preferred.

Animations optional.

---

# Builder Tracks

## Purpose

Explain available contribution domains.

---

## Available Tracks

Current Tracks:

- Artificial Intelligence
- UI/UX Design
- Graphic Design
- Frontend Development
- Backend Development
- Full Stack Development
- Social Media & Brand Marketing
- Business Marketing & Operations
- AI Content Creation
- Research & Development

Future tracks should be configurable from the Admin Portal.

---

## Track Card

Each Track should display:

- Name
- Short description
- Expected skills
- Learning Path
- Example work
- Apply option

---

## Business Rules

Applicants may select multiple Tracks.

Recommended maximum:

Three.

---

# Workspaces

## Purpose

Show visitors where Builders contribute.

---

## Initial Workspaces

VERITY

VEDA

Keystone

Convoke (Coming Soon)

---

## Workspace Card

Each Workspace displays:

- Name
- Description
- Status
- Technologies (optional)
- Contribution areas
- Current opportunities (future)

---

Visitors cannot access internal Workspace data.

---

# Academy

## Purpose

Demonstrate that Builders continue learning throughout the Fellowship.

The Academy does not host original educational content.

---

## Learning Philosophy

Learning Paths consist of curated external resources.

Examples:

- GitHub Skills
- Microsoft Learn
- Google
- HubSpot Academy
- Figma
- Hugging Face

---

## Learning Path Page

Each Track should include:

- Overview
- Suggested roadmap
- External resources
- Mandatory Requirements
- Recommended skills

Learning resources remain public.

Builder progress remains private.

---

# Community

## Purpose

Highlight the collaborative nature of the Fellowship.

---

## Official Platforms

Discord

WhatsApp

---

## Community Page

Should explain:

- Collaboration
- Office Hours (future)
- Community culture
- Communication expectations

Invitation links may be shown publicly or only after acceptance depending on operational preference.

---

# FAQ

## Purpose

Reduce repetitive questions.

---

## Initial Topics

Examples:

Is the Fellowship free?

Yes.

---

Is it remote?

(Answer configurable.)

---

Can I apply for multiple Tracks?

Yes.

Maximum three recommended.

---

How long is the Fellowship?

Continuous.

Builders progress individually.

---

Is there an interview?

Yes.

---

Will I receive a certificate?

Yes, after satisfying graduation requirements.

---

Do I need GitHub?

GitHub is optional during application.

Required for engineering contribution.

---

Can beginners apply?

Yes.

Motivation matters more than experience.

---

# Apply

## Purpose

Convert Visitors into Applicants.

---

## Behavior

Unauthenticated users

↓

Click Apply

↓

Authentication

↓

Applicant Dashboard

↓

Application Form

---

Returning authenticated users

↓

Continue Application

or

↓

View Application Tracker

---

## Business Rules

Applications require authentication.

Only authenticated Applicants may submit applications.

One active application per account.

---

## Navigation

Desktop Navigation

- Home
- Tracks
- Workspaces
- Academy
- Community
- FAQ
- Apply

---

Mobile Navigation

Responsive drawer.

Sticky Apply button preferred.

---

# Design Requirements

The Public Website must reuse the PlotArmour Studio design language.

Reuse:

- Typography
- Color palette
- Layout
- Components
- Motion
- Icons
- Buttons
- Cards
- Responsive behavior

The Fellowship should feel like another section of PlotArmour Studio—not a separate product.

---

# Accessibility

Minimum WCAG AA compliance.

Keyboard navigation.

Screen reader compatibility.

Proper semantic HTML.

Visible focus states.

---

# Performance

Target Lighthouse scores:

Performance >95

Accessibility >95

SEO >95

Best Practices >95

---

# Permissions

Visitor

✔ Browse

✔ Read

✔ Navigate

✔ Begin Application

Applicant

✔ Continue Application

✔ Track Application

Builder

Redirect to Builder Portal after login.

---

# Edge Cases

Visitor closes browser during authentication.

↓

Authentication resumes normally.

---

Authenticated Builder visits Public Website.

↓

May browse normally.

Apply button redirects to Builder Dashboard.

---

Applicant with submitted application clicks Apply.

↓

Redirect to Application Tracker.

---

Rejected Applicant clicks Apply.

↓

Configurable:

Either allow reapplication after cooldown or prevent duplicate applications.

---

# Acceptance Criteria

✓ Website fully responsive.

✓ Navigation consistent with PlotArmour Studio.

✓ Public information accessible without login.

✓ Authentication required before application.

✓ Returning users continue existing journey.

✓ Builder users redirected appropriately.

✓ Performance targets achieved.

✓ Accessibility requirements satisfied.

# Module 2 — Authentication

## Purpose

Authentication establishes a persistent identity for every user interacting with the PlotArmour Studio Fellowship platform.

Unlike traditional application systems where accounts are created after acceptance, the Fellowship requires authentication before an application can be submitted.

This enables every applicant to:

- Create and manage a personal account
- Save application progress
- Track application status
- Receive interview updates
- Continue using the same account after acceptance
- Access Builder resources after onboarding

Authentication is responsible only for establishing user identity.

Authorization determines what an authenticated user is permitted to access.

---

# Goals

The authentication system should:

- Minimize friction during onboarding
- Provide secure authentication
- Support multiple authentication providers
- Persist user identity throughout the Fellowship lifecycle
- Protect private resources
- Enable application tracking
- Scale with future authentication providers

---

# User Lifecycle

```
Visitor

↓

Create Account

↓

Applicant

↓

Builder

↓

Founder (if promoted)
```

The underlying account never changes.

Only the user's permissions evolve throughout the lifecycle.

---

# Authentication Route

The Fellowship exposes a single authentication route.

```
/auth
```

This page supports both:

- Sign In
- Create Account

Users should never have to choose between separate Login and Registration pages before entering the authentication flow.

Authentication should feel like a natural continuation of the Fellowship experience.

---

# Authentication Interface

The authentication interface should prioritize simplicity and speed.

The page should present two authentication options.

---

## Primary Authentication

### Continue with Google

Google Sign-In is the recommended authentication method.

It should be:

- Full-width
- Most visually prominent
- Positioned first
- Primary Call-to-Action

Google authentication provides:

- Faster onboarding
- Fewer abandoned applications
- Verified email addresses
- No password management
- Better overall user experience

---

## Secondary Authentication

### Continue with Email

This option opens the Email authentication flow.

Users may either:

- Sign In
- Create Account

without leaving the page.

---

# Authentication Modes

The authentication page contains two modes.

## Sign In

For returning users.

Supports:

- Google
- Email & Password

---

## Create Account

For new users.

Supports:

- Google
- Email Registration

Users may switch between Sign In and Create Account without leaving the page.

---

# Registration

## Google Registration

Flow:

Visitor

↓

Continue with Google

↓

Google Consent Screen

↓

Account Created

↓

Applicant Dashboard

No password is required.

No additional email verification is required.

This is the preferred registration path.

---

## Email Registration

Required Information:

- First Name
- Last Name
- Email Address
- Password
- Confirm Password

Users must accept:

- Terms of Service
- Privacy Policy
- Code of Conduct

before creating an account.

---

# Password Requirements

Applies only to Email accounts.

Minimum requirements:

- 8 characters
- One uppercase letter
- One lowercase letter
- One number

Special characters are recommended.

Passwords should never be displayed in plain text.

---

# Email Verification

## Google Accounts

Google provides verified email addresses.

No additional verification is required.

---

## Email Accounts

Email verification is mandatory.

Users cannot submit an application until their email address has been verified.

---

# Login

Supported methods:

- Continue with Google
- Email & Password

After successful authentication, users are redirected according to their lifecycle stage.

Visitor

↓

Applicant Dashboard

Applicant

↓

Continue Application

or

Application Tracker

Builder

↓

Builder Dashboard

Founder

↓

Founder Dashboard

---

# Forgot Password

Available only for Email accounts.

Flow:

Forgot Password

↓

Enter Email

↓

Password Reset Email

↓

Create New Password

↓

Sign In

Google-authenticated users do not use password reset within the Fellowship.

---

# Future Account Linking

Future versions may allow multiple authentication providers to be linked to a single account.

Example:

Google

+

GitHub

↓

One Fellowship Account

Users should never have duplicate accounts because they authenticated using different providers.

---

# Session Management

Authenticated sessions should:

- Persist across browser refreshes
- Survive normal browser restarts where appropriate
- Expire after inactivity
- Support manual logout
- Use secure session storage

---

# Authorization

Authentication identifies the user.

Authorization determines platform permissions.

Current role hierarchy:

```
Visitor

↓

Applicant

↓

Builder

↓

Founder
```

Future hierarchy:

```
Visitor

↓

Applicant

↓

Builder

↓

Lead

↓

Founder
```

Roles determine access to protected resources.

Changing a user's role must never create a new account.

---

# Route Protection

## Public Routes

Accessible without authentication.

Examples:

- Home
- Why Join
- Tracks
- Workspaces
- Academy
- Community
- FAQ

---

## Applicant Routes

Authentication required.

Accessible only to Applicants.

Examples:

- Application
- Application Tracker
- Applicant Profile
- Settings

---

## Builder Routes

Accessible only to Builders.

Examples:

- Builder Dashboard
- Workspaces
- Learning Requirements
- Contributions
- Announcements
- Builder Profile

---

## Founder Routes

Accessible only to Founders.

Examples:

- Founder Dashboard
- Applications
- Builders
- Workspaces
- Tracks
- Requirements
- Certificates
- Platform Settings

Unauthorized access should return:

- 403 Forbidden

or

Redirect the user to the appropriate dashboard.

---

# Authentication State

Every page should understand the current authentication state.

Possible states:

- Anonymous Visitor
- Authenticated Applicant
- Authenticated Builder
- Authenticated Founder

The interface should adapt automatically.

Examples:

Visitor

↓

Apply Now

Applicant

↓

Continue Application

Builder

↓

Go to Dashboard

Founder

↓

Open Founder Dashboard

---

# Navigation Behaviour

Unauthenticated Visitor

↓

Clicks Apply

↓

/auth

↓

Authenticate

↓

Applicant Dashboard

---

Authenticated Applicant

↓

Clicks Apply

↓

Continue Application

or

Application Tracker

---

Authenticated Builder

↓

Clicks Apply

↓

Builder Dashboard

---

Authenticated Founder

↓

Clicks Apply

↓

Founder Dashboard

---

# User Profile

Every authenticated user owns exactly one profile.

The profile evolves during the Fellowship lifecycle.

Applicant Profile

↓

Builder Profile

↓

Founder Profile (if promoted)

The underlying User record remains unchanged.

---

# Security Requirements

Passwords must:

- Never be stored in plaintext
- Be securely hashed

Sessions must:

- Use secure HTTP-only cookies
- Be encrypted
- Protect against CSRF where applicable
- Support secure logout

Authentication endpoints should implement:

- Rate limiting
- Brute-force protection
- Secure session handling

---

# Validation Rules

Validate:

- Email format
- Unique email address
- Password confirmation
- Password strength

Google accounts should authenticate using the same email address if an account already exists.

---

# Notifications

## Email Registration

Welcome Email

↓

Email Verification

---

## Google Registration

Welcome Email

---

## Password Reset

Password Reset Email

All authentication-related emails should follow the PlotArmour Studio visual identity.

---

# Edge Cases

## Google email already exists as an Email account

Prompt the user to sign in using Email.

Future account linking may merge both providers.

---

## Email already registered

Prompt the user to Sign In.

---

## Unverified Email attempts application

Prompt email verification.

Block application submission.

---

## Expired verification link

Allow the user to request a new verification email.

---

## Expired password reset link

Allow generation of a new reset email.

---

## Authenticated Builder visits /auth

Redirect to Builder Dashboard.

---

## Authenticated Applicant visits /auth

Redirect to Continue Application or Application Tracker.

---

## Authenticated Founder visits /auth

Redirect to Founder Dashboard.

---

# Implementation Notes

- Google Sign-In is the primary authentication method.
- Email & Password is fully supported as a secondary option.
- Authentication providers should be abstracted to allow future providers.
- User identity is immutable.
- User permissions are determined only by roles.
- Email verification is required only for Email accounts.
- Google-authenticated users are considered verified.
- Every authenticated user owns exactly one User record.
- Role-based redirects must derive from the authenticated user's lifecycle state.
- The authentication page should feel like part of the PlotArmour Studio ecosystem.

---

# Acceptance Criteria

- Authentication is required before application.
- The platform exposes a single `/auth` route.
- Continue with Google is the primary call-to-action.
- Continue with Email is always available.
- Users can switch between Sign In and Create Account without leaving the page.
- Google Sign-In works correctly.
- Email & Password authentication works correctly.
- One account exists per user.
- Email verification is enforced for Email accounts.
- Google accounts bypass email verification.
- Role-based redirects function correctly.
- Protected routes are secured.
- Password reset functions correctly.
- Sessions persist correctly.
- Users retain the same identity throughout the Fellowship lifecycle.
- Authentication maintains visual consistency with the PlotArmour Studio website.

# Module 3 — Application System

## Purpose

The Application System manages the complete journey from an authenticated Applicant submitting an application to the final admission decision.

It serves as the primary entry point into the Fellowship.

The system should provide a transparent, structured, and trackable application experience while giving the Founder team an efficient workflow for reviewing candidates.

---

# Goals

The Application System should:

- Collect consistent applicant information.
- Allow applicants to save progress.
- Support multi-stage application review.
- Track application status in real time.
- Prevent duplicate active applications.
- Maintain a complete history of application decisions.

---

# Scope

This module includes:

- Application eligibility
- Application form
- Draft applications
- Submission
- Validation
- Status tracking
- Interview scheduling
- Decision management
- Notifications

This module does not include:

- Builder Dashboard
- Workspaces
- Learning
- Contributions

Those are covered in later modules.

---

# Eligibility

Only authenticated Applicants may submit an application.

Visitors must authenticate before accessing the application.

Builders cannot create another application.

Founders cannot apply.

---

# Application Policy

Each user may have only one active application.

Possible states:

- Draft
- Submitted
- Under Review
- Interview Scheduled
- Interview Completed
- Accepted
- Rejected
- Withdrawn

Users may submit another application only if platform policy permits future reapplications.

---

# Application State Machine

Applications move through a controlled lifecycle.

```
Not Started
      │
      ▼
Draft
      │
      ▼
Submitted
      │
      ▼
Under Review
      │
 ┌────┴─────┐
 ▼          ▼
Interview  Rejected
     │
     ▼
Interview Completed
     │
     ▼
Accepted
     │
     ▼
Builder
```

An Application may only move through valid transitions.

Invalid transitions must be rejected by the system.


---

# Allowed State Transitions

| Current State | Allowed Next State |
|---------------|-------------------|
| Not Started | Draft |
| Draft | Submitted |
| Submitted | Under Review |
| Under Review | Interview Scheduled |
| Under Review | Rejected |
| Interview Scheduled | Interview Completed |
| Interview Scheduled | Cancelled (Future) |
| Interview Completed | Accepted |
| Interview Completed | Rejected |
| Accepted | Builder Onboarding |
| Draft | Withdrawn |
| Submitted | Withdrawn |

No other transitions are permitted.

--

# Transition Ownership

Applicants may:

- Create Draft
- Edit Draft
- Submit Application
- Withdraw Draft
- Withdraw Submitted Application

Applicants cannot:

- Accept themselves
- Reject themselves
- Schedule interviews
- Modify submitted applications

---

Founders may:

- Review applications
- Move applications to Under Review
- Schedule interviews
- Record interview completion
- Accept applicants
- Reject applicants

Founders cannot:

- Modify applicant responses
- Delete applications

--



# Draft Applications

Applications should automatically save while the applicant is completing the form.

Applicants may:

- Leave the application.
- Return later.
- Continue editing until submission.

Drafts are editable.

Submitted applications are read-only.

---

# Application Form

The application should collect the following information.

## Personal Information

- First Name
- Last Name
- Email Address (read-only from account)
- Country
- Time Zone

---

## Professional Information

- Current Occupation
- Experience Level
- Portfolio URL (optional)
- GitHub Profile (recommended)
- LinkedIn Profile (optional)

---

## Fellowship Information

Preferred Tracks

Applicants may select up to three tracks.

Examples:

- AI
- Frontend
- Backend
- Full Stack
- UI/UX
- Graphic Design
- Research
- Marketing

---

Availability

Applicants indicate:

- Hours per week available
- Preferred working hours

---

Motivation

Applicants explain:

Why do you want to join PlotArmour Studio Fellowship?

---

Experience

Applicants describe:

Previous projects, work, or relevant experience.

---

Additional Information

Optional free-text field.

---

# Validation

Required fields must be completed.

Track selection cannot exceed three.

Email comes from the authenticated account and cannot be changed.

URLs must be valid.

Long-form responses should respect character limits.

The application cannot be submitted until all required fields pass validation.

---

# Submission

Upon submission:

Draft

↓

Submitted

The application becomes read-only.

Applicants receive:

- Confirmation message
- Confirmation email

---

# Application Status

Applicants should always know the current state of their application.

Possible statuses:

Draft

Submitted

Under Review

Interview Scheduled

Interview Completed

Accepted

Rejected

Withdrawn

Status should be visible on both the Applicant Dashboard and Application Tracker.

---

# Review Workflow

Review actions trigger state transitions.

Examples:

Review

↓

Move to Under Review

↓

Schedule Interview

↓

Interview Completed

↓

Accept

Each transition must:

- record timestamp
- record actor
- record previous state
- record new state

The transition history is immutable.

---

# Interview

Applicants selected for interview receive:

- Interview invitation
- Date
- Time
- Meeting platform
- Preparation instructions

Applicants should be able to confirm attendance.

---

# Decision

Possible outcomes:

Accepted

Rejected

Accepted applicants become Builders.

Rejected applicants retain their Applicant account.

---

# Withdrawal

Applicants may withdraw an application before a final decision.

Withdrawn applications remain in history.

---

# Notifications

Applicants should receive notifications for:

- Draft saved
- Application submitted
- Application under review
- Interview invitation
- Interview reminder
- Accepted
- Rejected
- Application withdrawn

Notifications may be delivered:

- In-app
- Email

---

# Audit History

Every Application maintains an immutable audit log.

Each event records:

- Timestamp
- Previous State
- New State
- User who initiated the action
- Optional notes

Example

```
12 Jul 2026

Draft Created

↓

13 Jul 2026

Submitted

↓

15 Jul 2026

Moved to Under Review

↓

17 Jul 2026

Interview Scheduled

↓

20 Jul 2026

Interview Completed

↓

21 Jul 2026

Accepted
```

Audit history must never be deleted.

---

# Permissions

Visitor

No access.

Applicant

Create and manage own application.

Builder

Cannot submit new applications.

Founder

View and manage all applications.

---

# Edge Cases

Applicant closes browser.

↓

Draft automatically saved.

---

Applicant attempts second application.

↓

Prevent creation.

---

Builder attempts to apply.

↓

Redirect to Builder Dashboard.

---

Applicant edits submitted application.

↓

Editing disabled.

---

Interview cancelled.

↓

Founder reschedules interview.

Applicant notified.

---

Founder changes application status.

↓

Applicant immediately sees updated status.

---

# Business Rules

One active application per user.

Applications are immutable after submission.

Application responses cannot be edited by Founders.

State transitions must be valid.

Every transition creates an audit event.

Applications are never hard deleted.

Accepted applications automatically trigger Builder onboarding.

Rejected applications remain permanently visible to Founders.

Applicants may only view their own applications.

Founders may view every application.

---

# Implementation Notes

The Application entity should be treated as a state machine.

State transitions should be centralized rather than scattered throughout the application.

Business rules should validate every transition before it occurs.

Notifications should be triggered by state transitions.

Application history should be append-only.

Builder onboarding should begin automatically when an application enters the Accepted state.

Future workflow stages should be added by extending the state machine rather than introducing ad hoc flags.

---

# Acceptance Criteria

- Authenticated Applicants can create an application.
- Drafts are automatically saved.
- Validation prevents incomplete submissions.
- Applicants can track application status.
- Founders can review applications.
- Interview scheduling is supported.
- Decisions are recorded.
- Accepted applicants transition to Builder onboarding.
- Application history is preserved.
- Duplicate active applications are prevented.

# Module 4 — Applicant Portal

## Purpose

The Applicant Portal is the primary workspace for every Applicant.

It provides everything required before becoming a Builder.

The portal should guide Applicants through the admission process while keeping them informed of their current status.

The portal should always communicate one thing clearly:

"What should I do next?"

---

# Goals

The Applicant Portal should:

- Guide applicants through their application journey.
- Clearly communicate application progress.
- Surface pending actions.
- Reduce uncertainty.
- Keep applicants informed.
- Maintain a simple and focused interface.

---

# Portal Sections

The Applicant Portal contains:

- Overview
- Application
- Application Tracker
- Profile
- Notifications
- Settings

---

# Overview

The Overview is the Applicant's home page.

It should immediately answer:

- What is my current application status?
- Is any action required?
- What happens next?

---

## Overview Components

Application Status Card

Shows:

- Current status
- Last updated
- Next expected step

---

Next Action

Examples:

Complete your application.

Schedule your interview.

Confirm attendance.

Wait for review.

---

Recent Activity

Timeline showing:

- Draft saved
- Application submitted
- Interview scheduled
- Status updates

---

Announcements

Optional platform announcements.

Examples:

Applications close Friday.

Interview schedule updated.

New Fellowship tracks announced.

---

# Application

This section contains the editable application while it is in Draft state.

After submission it becomes read-only.

Applicants should clearly understand:

Draft

↓

Editable

Submitted

↓

Read-only

---

# Application Tracker

Displays the application's lifecycle.

Example:

✓ Draft Created

↓

✓ Submitted

↓

✓ Under Review

↓

○ Interview Scheduled

↓

○ Accepted

Future stages remain visible but inactive.

Applicants should always know where they are.

---

# Profile

Applicants manage:

- Personal information
- Country
- Time zone
- Portfolio
- GitHub
- LinkedIn

Email cannot be changed from this screen.

---

# Notifications

Displays Fellowship notifications.

Examples:

Application submitted.

Interview invitation.

Interview reminder.

Decision available.

Unread notifications should be clearly indicated.

---

# Settings

Settings include:

- Notification preferences
- Account settings
- Password management
- Connected authentication providers (future)

---

# Empty States

Examples:

No notifications.

↓

You're all caught up.

---

No application started.

↓

Start your Fellowship application.

---

No profile image.

↓

Upload a profile picture.

---

# Loading States

Every section should provide loading feedback.

Avoid blank pages.

---

# Error States

Common errors include:

Failed to load application.

↓

Retry.

---

Notification fetch failed.

↓

Reload.

---

Unexpected error.

↓

Contact support.

---

# Permissions

Visitor

No access.

Applicant

Own portal only.

Builder

Redirect to Builder Dashboard.

Founder

Redirect to Founder Dashboard.

---

# Business Rules

Applicants may only view their own information.

Submitted applications are read-only.

Portal actions must respect application state.

Every status update should appear automatically.

---

# Implementation Notes

The Applicant Portal should not become a dashboard full of metrics.

It is a workflow-oriented interface.

Every screen should help the applicant complete the next step in the Fellowship journey.

The current application state should drive the interface rather than conditional logic scattered across components.

---

# Acceptance Criteria

Applicants can:

- View application status.
- Continue draft applications.
- Track progress.
- Update profile.
- Read notifications.
- Manage settings.

The portal clearly communicates the next required action.

Applicants never see Builder-only functionality.

# State-Driven Experience (Locked)

## Design Principle

The Applicant Portal is a state-driven interface.

It is not a traditional dashboard.

The interface should adapt to the Applicant's current stage in the Fellowship journey.

Rather than presenting static widgets or generic statistics, the portal should surface the single most relevant information and action for the Applicant.

The primary question every screen should answer is:

> What should I do next?

---

## UI Behaviour

The current Application State determines the primary interface.

Every major section should adapt automatically based on the Applicant's current state.

The user should never need to interpret complex dashboards to understand what happens next.

---

## State Examples

### Draft

Primary Message

Complete your application.

Primary Action

Continue Application

Supporting Information

- Progress
- Remaining required fields
- Last saved

---

### Submitted

Primary Message

Application submitted successfully.

Primary Action

No action required.

Supporting Information

- Submission date
- Current status
- Expected review timeline

---

### Under Review

Primary Message

Your application is currently under review.

Primary Action

No action required.

Supporting Information

- Review started
- Expected next step

---

### Interview Scheduled

Primary Message

Your interview has been scheduled.

Primary Action

Confirm Attendance

Supporting Information

- Date
- Time
- Meeting Platform
- Preparation Instructions

---

### Interview Completed

Primary Message

Interview completed.

Primary Action

Await decision.

Supporting Information

- Interview date
- Current status

---

### Accepted

Primary Message

Congratulations!

Welcome to PlotArmour Studio Fellowship.

Primary Action

Start Builder Onboarding

Supporting Information

- Acceptance date
- Next onboarding step

---

### Rejected

Primary Message

Application unsuccessful.

Primary Action

View Feedback (if available)

Supporting Information

- Decision date
- Reapplication policy

---

### Withdrawn

Primary Message

Application withdrawn.

Primary Action

None

Supporting Information

- Withdrawal date

---

## Design Rules

Every state should have:

- one primary message
- one primary action (if required)
- supporting contextual information

Avoid presenting multiple competing calls-to-action.

The interface should always prioritize clarity over information density.

---

## Business Rules

The Applicant Portal must derive its interface directly from the Application State.

No manual UI configuration should be required.

Introducing a new Application State should automatically allow a corresponding interface to be defined without redesigning the portal.

---

## Implementation Notes

Treat the interface as a presentation layer for the Application State Machine.

Avoid scattered conditional rendering throughout the application.

Instead, each Application State should map to a dedicated UI configuration describing:

- headline
- description
- primary action
- secondary actions
- supporting information

This keeps the portal predictable, maintainable, and easy to extend.

# Module 5 — Builder Onboarding

## Purpose

Builder Onboarding is the transition from Applicant to Builder.

It prepares newly accepted applicants to begin contributing to PlotArmour Studio Workspaces.

The onboarding process should be concise, structured, and action-oriented.

Its goal is not to teach everything.

Its goal is to make Builders ready to contribute.

---

# Goals

Builder Onboarding should:

- Welcome new Builders.
- Introduce the Fellowship.
- Complete required setup.
- Assign the first Workspace.
- Verify GitHub readiness.
- Explain contribution expectations.
- Transition Builders into active contribution.

---

# Trigger

Builder Onboarding begins automatically when an Application enters the Accepted state.

Applicants should be redirected to the Builder Onboarding experience after accepting their invitation.

---

# Onboarding State Machine

```
Pending

↓

Started

↓

Profile Complete

↓

GitHub Connected

↓

Workspace Assigned

↓

Requirements Complete

↓

Completed

↓

Builder Dashboard
```

Builders may only move through valid onboarding states.

---

# Onboarding Steps

## Step 1 — Welcome

Purpose

Welcome the Builder to PlotArmour Studio Fellowship.

Display:

- Congratulations message
- Fellowship philosophy
- What happens next

Primary Action

Begin Onboarding

---

## Step 2 — Complete Profile

Builders review and complete:

- Profile picture
- Bio
- Portfolio
- GitHub username
- Time zone
- Preferred communication

Required fields should be clearly identified.

---

## Step 3 — GitHub Readiness

GitHub is required for contribution.

Builders should:

- Connect their GitHub account (if supported)
- Confirm GitHub username
- Review GitHub Fundamentals requirement

The onboarding process should explain why GitHub is central to the Fellowship.

---

## Step 4 — Community

Introduce official community platforms.

- Discord
- WhatsApp

Builders should receive invitation links.

Community participation is encouraged.

---

## Step 5 — Workspace Assignment

Builders receive their initial Workspace assignment.

Assignments are determined by:

- Selected tracks
- Skills
- Fellowship needs
- Founder decisions

The assigned Workspace should display:

- Name
- Description
- Objectives
- Workspace Lead
- Repository links

---

## Step 6 — Contribution Expectations

Explain:

- Contribution workflow
- Communication expectations
- Code review process
- Professional conduct

Builders should understand how work happens inside PlotArmour Studio.

---

## Step 7 — Finish

Display:

Welcome to PlotArmour Studio Fellowship.

Primary Action

Go to Builder Dashboard

---

# GitHub Fundamentals

GitHub Fundamentals is the only mandatory learning requirement during onboarding.

Builders should complete it before making their first contribution.

The Fellowship should provide curated external resources rather than proprietary lessons.

Completion status should be tracked.

---

# Progress

The onboarding experience should display progress.

Example:

```
Profile
✓

GitHub
✓

Workspace
○

Contribution
○
```

Progress should motivate completion without overwhelming the Builder.

---

# Notifications

Builders should receive notifications for:

- Welcome
- Workspace assignment
- GitHub requirement
- Onboarding completed

Notifications may be delivered through:

- In-app
- Email

---

# Permissions

Applicants

No access.

Builders

Access only to their own onboarding.

Founders

View onboarding progress for all Builders.

Manage assignments.

---

# Business Rules

Every accepted Applicant receives one onboarding.

Onboarding begins automatically after acceptance.

GitHub Fundamentals is mandatory.

Workspace assignment occurs before onboarding completion.

Builders cannot skip required onboarding steps.

Onboarding history is preserved.

---

# Empty States

Workspace not yet assigned.

↓

Your Workspace assignment is being prepared.

---

No profile picture.

↓

Upload a profile picture.

---

# Error States

GitHub connection failed.

↓

Retry.

---

Workspace assignment unavailable.

↓

Contact your Fellowship Lead.

---

# Implementation Notes

Builder Onboarding should be modeled as its own state machine.

Each onboarding step should correspond to a valid onboarding state.

Completion of a step should trigger the next available step automatically.

Builder Dashboard access should be granted only after onboarding reaches the Completed state.

---

# Acceptance Criteria

- Accepted applicants automatically begin onboarding.
- Profile completion is supported.
- GitHub readiness is verified.
- Community invitations are provided.
- Workspace assignment is completed.
- GitHub Fundamentals is tracked.
- Onboarding progress is visible.
- Completed onboarding redirects to the Builder Dashboard.

# Module 6 — Builder Portal

## Purpose

The Builder Portal is the primary workspace for active Builders.

It serves as the central place where Builders understand their responsibilities, access their assigned Workspaces, monitor their progress, complete learning requirements, and contribute to PlotArmour Studio.

The Builder Portal is designed as a workflow-oriented interface.

Its purpose is to answer one question:

> What should I work on next?

---

# Goals

The Builder Portal should enable Builders to:

- Understand their current responsibilities.
- Access assigned Workspaces.
- View contribution progress.
- Complete required learning.
- Stay informed through notifications.
- Track Fellowship progression.

---

# Entry Criteria

A user gains access to the Builder Portal only after:

- Successfully completing Builder Onboarding.
- Holding the Builder role.

Applicants and Visitors must not have access.

---

# Navigation

The Builder Portal contains the following sections:

- Overview
- Workspaces
- Tasks
- Learning
- Contributions
- Profile
- Notifications
- Settings

Future modules may introduce additional sections.

---

# Overview

## Purpose

The Overview provides a concise summary of the Builder's current state.

It should emphasize actionable information rather than statistics.

### Display

- Current Workspace(s)
- Pending Tasks
- Learning Requirements
- Contribution Summary
- Recent Notifications
- Upcoming Deadlines

### Primary Action

Continue Working

---

# Workspaces

Displays all Workspaces assigned to the Builder.

For each Workspace, show:

- Name
- Description
- Role
- Lead
- Status
- Active Sprint (if applicable)

Selecting a Workspace opens the Workspace experience.

---

# Tasks

Displays all tasks assigned to the Builder.

Tasks may originate from:

- Workspace Leads
- Founders
- System-generated learning requirements

Each task should display:

- Title
- Workspace
- Priority
- Due Date
- Status

Builders should be able to filter and sort tasks.

---

# Learning

Displays required and optional learning activities.

Learning is contextual.

Requirements should be linked to current Workspace responsibilities whenever possible.

Display:

- Required Learning
- Recommended Learning
- Completion Status

---

# Contributions

Displays the Builder's contribution history.

Examples include:

- Pull Requests
- Issues
- Code Reviews
- Documentation
- Design Deliverables
- Marketing Contributions

Contribution records should remain immutable.

---

# Profile

Builders can manage:

- Personal Information
- Portfolio
- GitHub Username
- Communication Preferences
- Availability
- Track Preferences

Email address remains immutable.

---

# Notifications

Display:

- Workspace updates
- Task assignments
- Learning reminders
- Contribution feedback
- Fellowship announcements

Notifications should be grouped by recency.

---

# Settings

Builders can manage:

- Notification preferences
- Password (Email users)
- Connected authentication providers
- Privacy settings

Future authentication providers should appear automatically when supported.

---

# Permissions

Visitor

No access.

Applicant

No access.

Builder

Access only to their own Builder Portal.

Founder

Redirected to the Founder Portal.

---

# Business Rules

Builders must belong to at least one Workspace.

Every task belongs to a Workspace.

Learning requirements may be global or Workspace-specific.

Contribution history cannot be modified by Builders.

Only authorized roles may assign tasks.

---

# Empty States

No assigned Workspace.

↓

You haven't been assigned to a Workspace yet.

---

No pending tasks.

↓

You're all caught up. Check back later for new work.

---

No learning requirements.

↓

No learning is currently required.

---

# Error States

Unable to load Workspaces.

↓

Retry loading your Workspaces.

---

Unable to load tasks.

↓

Refresh the page or try again later.

---

# Implementation Notes

The Builder Portal should follow the platform's Design Philosophy.

Interfaces should be state-driven where appropriate.

The Overview should prioritize actionable items over metrics.

Each major section should expose one clear primary action.

Workspace functionality should be implemented separately in Module 7.

---

# Acceptance Criteria

- Only Builders may access the Builder Portal.
- Assigned Workspaces are displayed.
- Tasks are visible and filterable.
- Learning requirements are tracked.
- Contribution history is available.
- Notifications are displayed.
- Profile management is supported.
- Settings are configurable.

# Module 7 — Workspace System

## Purpose

A Workspace is the primary operational environment where Builders collaborate to design, build, and launch products under PlotArmour Studio.

Every Builder belongs to at least one Workspace.

Workspaces organize people, objectives, tasks, learning, discussions, and contributions around a shared mission.

---

# Goals

The Workspace System should:

- Organize Builders into collaborative teams.
- Provide a single source of truth for project work.
- Encourage transparent communication.
- Track progress toward Workspace objectives.
- Connect tasks, learning, and contributions.

---

# Workspace Lifecycle

A Workspace progresses through the following lifecycle:

```
Planned
    ↓
Active
    ↓
Paused
    ↓
Completed
        └── Archived
```

Only valid state transitions are permitted.

Archived Workspaces remain accessible in read-only mode.

---

# Workspace Types

The platform should support different Workspace types.

Examples include:

- Product Development
- Internal Operations
- Research & Development
- Marketing
- Design
- AI Initiatives

Additional Workspace types may be introduced without changing the core system.

---

# Workspace Structure

Each Workspace contains:

- Overview
- Members
- Objectives
- Tasks
- Learning
- Contributions
- Resources
- Activity

---

# Overview

The Overview summarizes the Workspace.

Display:

- Name
- Description
- Status
- Objectives
- Active Members
- Current Sprint (optional)
- Recent Activity

Primary Action

Continue Working

---

# Members

Displays all Workspace members.

For each member, display:

- Name
- Role
- Track
- Responsibilities

Workspace Leads should be clearly identified.

---

# Objectives

Each Workspace should define clear objectives.

Objectives should:

- be measurable
- have an owner
- have a status
- support the Fellowship mission

Objectives may contain milestones.

---

# Tasks

Displays all Workspace tasks.

Tasks should support:

- Assignment
- Priority
- Due Date
- Status
- Labels
- Dependencies

Task management is defined in Module 8.

---

# Learning

Displays Workspace-specific learning requirements.

Learning may include:

- Required resources
- Recommended resources
- Documentation
- Workshops

Learning is contextual to Workspace responsibilities.

Learning management is defined in Module 9.

---

# Contributions

Displays contributions made within the Workspace.

Examples:

- Pull Requests
- Documentation
- Design Assets
- Marketing Deliverables
- Research
- Reviews

Contribution scoring is defined in Module 10.

---

# Resources

Provides shared Workspace resources.

Examples:

- Documentation
- Design Files
- Repository Links
- API References
- Meeting Notes

Resources should remain organized and searchable.

---

# Activity

Displays a chronological activity feed.

Examples:

- Member joined
- Task assigned
- PR merged
- Objective completed
- Learning completed

Activity should improve transparency without overwhelming users.

---

# Roles

Workspace members may have different responsibilities.

Initial roles:

- Workspace Lead
- Builder

Future roles may include:

- Reviewer
- Mentor
- Observer

Permissions are determined by role.

---

# Permissions

Visitor

No access.

Applicant

No access.

Builder

Access only to assigned Workspaces.

Workspace Lead

Manage assigned Workspace.

Founder

Full access to all Workspaces.

---

# Business Rules

Every Workspace must have:

- at least one Lead
- at least one Objective
- at least one Member

Builders may belong to multiple Workspaces.

Tasks, learning, and contributions must belong to a Workspace.

Archived Workspaces become read-only.

Workspace membership changes should be recorded in the audit history.

---

# Empty States

No members.

↓

Invite Builders to this Workspace.

---

No objectives.

↓

Create your first objective.

---

No tasks.

↓

Create the first task.

---

No contributions.

↓

Workspace contributions will appear here.

---

# Error States

Unable to load Workspace.

↓

Retry.

---

Insufficient permissions.

↓

You do not have permission to access this Workspace.

---

# Implementation Notes

The Workspace is an aggregate within the domain model.

Tasks, learning, contributions, and resources belong to a Workspace.

Workspace state should determine available actions.

Membership changes should be audited.

Workspace navigation should remain consistent across all Workspaces.

---

# Acceptance Criteria

- Workspaces support lifecycle states.
- Members can be managed.
- Objectives are tracked.
- Tasks are associated.
- Learning is contextual.
- Contributions are displayed.
- Resources are organized.
- Activity is recorded.
- Role-based permissions are enforced.

# Module 8 — Task Management

## Purpose

The Task Management System is responsible for planning, assigning, tracking, and completing work within Workspaces.

Every meaningful contribution begins with a task.

Tasks provide clarity, accountability, and transparency throughout the Fellowship.

---

# Goals

The Task Management System should:

- Organize work into manageable units.
- Clearly communicate responsibilities.
- Track progress from creation to completion.
- Support collaboration between Builders.
- Connect work to Workspace objectives.
- Generate contribution records upon completion where applicable.

---

# Task Lifecycle

Tasks progress through the following lifecycle.

```
Backlog
    ↓
Ready
    ↓
In Progress
    ↓
In Review
    ↓
Completed
```

Alternative terminal states:

```
Backlog
    ↓
Cancelled
```

```
In Progress
    ↓
Blocked
        ↓
In Progress
```

Only valid transitions are permitted.

---

# Task Types

The system should support multiple task categories.

Examples:

- Feature
- Bug
- Documentation
- Design
- Marketing
- Research
- Learning
- Operations

Additional task types may be introduced in the future.

---

# Task Structure

Each task contains:

- Title
- Description
- Workspace
- Type
- Status
- Priority
- Assignee(s)
- Creator
- Due Date
- Labels
- Dependencies
- Related Resources

Every task should have a unique identifier.

---

# Priority Levels

Supported priorities:

- Low
- Medium
- High
- Critical

Priority communicates urgency, not importance.

---

# Assignment

Tasks may be:

- Unassigned
- Assigned to one Builder
- Assigned to multiple Builders (future support)

Builders should only see tasks relevant to them by default.

---

# Task Details

A task page should display:

- Description
- Objectives
- Acceptance Criteria
- Discussion
- Attachments
- Related Resources
- Activity Timeline

The task should clearly communicate what success looks like.

---

# Status Management

Only authorized users may transition tasks between states.

Examples:

Workspace Lead

- Create tasks
- Assign tasks
- Cancel tasks
- Review tasks

Builder

- Start assigned tasks
- Mark ready for review
- Respond to feedback

Founder

- Full access

---

# Review Process

Tasks requiring review enter the **In Review** state.

Reviewers may:

- Approve
- Request Changes

Requested changes return the task to:

```
In Progress
```

Approved tasks transition to:

```
Completed
```

---

# Dependencies

Tasks may depend on other tasks.

A dependent task should clearly indicate:

- Blocking task
- Dependency status

Blocked tasks should communicate why work cannot continue.

---

# Activity Timeline

Every task records significant events.

Examples:

- Created
- Assigned
- Started
- Commented
- Submitted for Review
- Approved
- Completed
- Cancelled

Activity history is immutable.

---

# Notifications

Notify relevant users when:

- Assigned
- Reassigned
- Due soon
- Review requested
- Approved
- Returned for changes
- Completed

Notifications should be contextual and actionable.

---

# Search & Filtering

Builders should be able to filter tasks by:

- Workspace
- Status
- Priority
- Type
- Due Date
- Assignee

Search should support task title and identifier.

---

# Permissions

Visitor

No access.

Applicant

No access.

Builder

View and update assigned tasks.

Workspace Lead

Create and manage Workspace tasks.

Founder

Full access.

---

# Business Rules

Every task belongs to exactly one Workspace.

Every task has one current state.

Completed tasks become read-only except for comments.

Cancelled tasks cannot be restarted.

Task transitions should be audited.

Tasks should support future integrations with GitHub Issues.

---

# Empty States

No assigned tasks.

↓

You have no active tasks.

---

No backlog items.

↓

The Workspace backlog is currently empty.

---

No completed tasks.

↓

Completed work will appear here.

---

# Error States

Task not found.

↓

The requested task no longer exists or you do not have permission to view it.

---

Unable to update task.

↓

Retry your request.

---

# Implementation Notes

Tasks are domain entities.

Task progression should be implemented as a finite state machine.

Task transitions should generate domain events.

Contribution records may be created automatically when tasks reach the Completed state, depending on Workspace rules.

GitHub synchronization should remain optional and configurable.

---

# Acceptance Criteria

- Tasks support lifecycle states.
- Tasks belong to Workspaces.
- Tasks support priorities and types.
- Assignment is supported.
- Reviews are supported.
- Dependencies are supported.
- Activity history is recorded.
- Notifications are generated.
- Role-based permissions are enforced.

# Module 9 — Learning System

## Purpose

The Learning System supports Builders by providing structured learning that complements their contribution within Workspaces.

Learning is integrated into real work rather than delivered as standalone courses.

The goal is to help Builders acquire the knowledge and skills required to contribute effectively.

---

# Goals

The Learning System should:

- Support contribution through contextual learning.
- Recommend relevant learning resources.
- Track required learning.
- Measure completion.
- Encourage continuous growth.
- Avoid becoming a traditional Learning Management System (LMS).

---

# Learning Philosophy

Learning follows a work-first approach.

Builders learn while contributing to Workspaces.

Learning should always have context.

Examples:

Assigned to a React task

↓

Recommended React documentation

---

Assigned to backend APIs

↓

Recommended FastAPI documentation

---

Assigned to GitHub workflow

↓

Required GitHub Fundamentals

Learning should reinforce work rather than interrupt it.

---

# Learning Types

The platform supports:

## Required Learning

Mandatory learning required before or during specific responsibilities.

Examples:

- GitHub Fundamentals
- Workspace onboarding documentation
- Security guidelines

---

## Recommended Learning

Suggested resources that help Builders perform better.

Completion is optional.

---

## Self-Directed Learning

Builders may explore additional resources independently.

These resources do not affect Fellowship progression.

---

# Learning Sources

The Fellowship primarily references external resources.

Examples include:

- Official Documentation
- GitHub Skills
- Microsoft Learn
- MDN
- Google Developers
- OpenAI Documentation

The Fellowship should avoid duplicating high-quality public learning material.

---

# Learning Requirements

Each requirement contains:

- Title
- Description
- Resource
- Type
- Estimated Duration
- Completion Status
- Related Workspace
- Related Skill

---

# Assignment

Learning requirements may be assigned by:

- System
- Workspace Lead
- Founder

Assignments should always have a clear reason.

---

# Progress

Builders should be able to view:

- Completed learning
- Pending learning
- Recommended learning

Progress should be easy to understand.

Learning should never dominate the Builder Portal.

---

# Completion

A learning requirement may be completed through:

- Manual confirmation
- Quiz (future)
- External verification (future)
- GitHub Skills completion (future)

Completion methods should remain extensible.

---

# Recommendations

The platform should recommend learning based on:

- Builder track
- Assigned Workspace
- Active tasks
- Previous learning

Recommendations should remain relevant to current work.

---

# Skills

Learning contributes toward skill development.

Examples:

Frontend Development

Backend Development

AI Engineering

UI/UX Design

Marketing

Research

Skills should reflect practical experience rather than course completion alone.

---

# Notifications

Builders should receive notifications for:

- Newly assigned learning
- Upcoming required learning
- Completed learning
- New recommendations

Notifications should be supportive rather than disruptive.

---

# Permissions

Visitor

No access.

Applicant

No access.

Builder

View assigned and recommended learning.

Workspace Lead

Assign Workspace learning.

Founder

Manage all learning requirements.

---

# Business Rules

Learning should support contribution.

Learning should never block contribution unless explicitly required.

GitHub Fundamentals remains mandatory during onboarding.

Required learning should clearly state why it is required.

Learning history should be preserved.

---

# Empty States

No required learning.

↓

You're up to date with your learning requirements.

---

No recommendations.

↓

We'll recommend learning as your responsibilities grow.

---

# Error States

Unable to load learning.

↓

Retry.

---

Learning resource unavailable.

↓

This resource is currently unavailable.

---

# Implementation Notes

Learning is a supporting domain.

Learning requirements should reference Workspaces and Tasks where applicable.

Recommendations should be generated using Builder context.

The platform should store references to external resources rather than duplicating their content.

---

# Acceptance Criteria

- Required learning is supported.
- Recommended learning is supported.
- External resources are referenced.
- Learning assignments are tracked.
- Progress is visible.
- Notifications are generated.
- Learning history is preserved.

# Module 10 — Contribution Records

## Purpose

Contribution Records provide a permanent history of work completed by Builders throughout the Fellowship.

They recognize meaningful participation rather than measuring activity alone.

---

## Goals

The Contribution Record system should:

- Record completed work.
- Provide a contribution history.
- Support Builder progression.
- Feed contribution scoring.
- Preserve an audit trail.

---

## Contribution Sources

Contribution Records may be generated from:

- Completed Tasks
- Pull Requests
- Code Reviews
- Documentation
- Design Deliverables
- Marketing Assets
- Research
- Community Contributions

Additional sources may be added in the future.

---

## Contribution Record

Each record contains:

- Title
- Type
- Workspace
- Builder
- Date
- Related Task (optional)
- Evidence
- Contribution Score

Contribution records are immutable.

---

## Contribution Score

Contribution Score reflects consistent and meaningful participation.

It should consider:

- Quality
- Consistency
- Impact

The scoring algorithm is defined separately and may evolve over time.

---

## Builder Experience

Builders can:

- View contribution history.
- Filter contributions.
- Access supporting evidence.

Builders cannot edit contribution records.

---

## Business Rules

Contribution Records are generated by the platform or authorized users.

Records should always reference their originating Workspace.

Deleted tasks must not remove historical contributions.

Contribution history remains available after graduation.

# Module 11 — Founder Portal

## Purpose

The Founder Portal enables authorized administrators to manage the Fellowship, Builders, Workspaces, and platform operations.

It provides oversight, decision-making, and operational tools required to run the Fellowship.

---

## Goals

The Founder Portal should allow Founders to:

- Manage applications.
- Manage Builders.
- Manage Workspaces.
- Assign tasks.
- Monitor platform activity.
- Review contribution progress.
- Configure platform settings.

---

## Navigation

The Founder Portal includes:

- Dashboard
- Applications
- Builders
- Workspaces
- Tasks
- Learning
- Reports
- Settings

---

## Dashboard

The dashboard provides an operational overview.

Display:

- Pending Applications
- Active Builders
- Active Workspaces
- Pending Reviews
- Outstanding Tasks
- Recent Activity

The dashboard should prioritize actions requiring attention.

---

## Applications

Founders can:

- Review submissions
- Schedule interviews
- Accept applicants
- Reject applicants
- View application history

Application workflow is defined in Module 3.

---

## Builders

Founders can:

- View Builder profiles
- Track onboarding progress
- Manage Builder status
- Assign or remove Workspaces
- View contribution history

---

## Workspaces

Founders can:

- Create Workspaces
- Archive Workspaces
- Assign Workspace Leads
- Manage membership
- Review objectives

Workspace management is defined in Module 7.

---

## Tasks

Founders can:

- Create tasks
- Assign tasks
- Review progress
- Resolve blocked tasks

Task workflow is defined in Module 8.

---

## Learning

Founders can:

- Assign required learning
- Recommend resources
- Review completion

Learning management is defined in Module 9.

---

## Reports

Reports provide operational insights.

Examples:

- Application pipeline
- Builder activity
- Workspace progress
- Learning completion
- Contribution trends

Reports should support decision-making rather than exhaustive analytics.

---

## Settings

Founders can configure platform-wide settings, including:

- Fellowship configuration
- Authentication providers
- Notifications
- Tracks
- Workspace categories

---

## Business Rules

Only users with the Founder role may access the Founder Portal.

Administrative actions should be recorded in the audit log.

Sensitive operations should require confirmation where appropriate.

# Module 12 — Notifications

## Purpose

The Notification System keeps users informed about important events throughout the Fellowship.

Notifications should be timely, relevant, and actionable.

---

## Goals

The Notification System should:

- Inform users of important events.
- Encourage timely action.
- Reduce missed responsibilities.

---

## Notification Types

Examples include:

- Application updates
- Interview invitations
- Workspace assignments
- Task assignments
- Learning reminders
- Contribution feedback
- Platform announcements

---

## Delivery Channels

Supported channels:

- In-app
- Email

Additional channels may be introduced in the future.

---

## Business Rules

Notifications should reference the originating event.

Users may configure notification preferences where appropriate.

Notifications should never replace critical platform state.

# Module 13 — Graduation & Certificates

## Purpose

The Graduation System recognizes Builders who have successfully completed their Fellowship journey.

Graduation acknowledges sustained contribution rather than course completion.

---

## Goals

The Graduation System should:

- Recognize Builder achievements.
- Preserve Fellowship history.
- Issue certificates.
- Support alumni recognition.

---

## Graduation Criteria

Graduation requirements are defined by the Fellowship and may include:

- Contribution history
- Required learning
- Workspace participation
- Founder approval

---

## Certificates

Certificates should include:

- Builder Name
- Fellowship Track(s)
- Completion Date
- Certificate Identifier

Certificates should remain verifiable.

---

## Alumni

Graduated Builders retain access to:

- Their profile
- Contribution history
- Certificates

Administrative permissions are removed upon graduation.

# Module 14 — Platform Administration

## Purpose

Platform Administration manages global configuration for the Fellowship.

These settings affect the platform as a whole rather than individual users or Workspaces.

---

## Scope

Platform Administration includes:

- Fellowship tracks
- Workspace categories
- User roles
- Authentication providers
- Notification settings
- Platform announcements

---

## Business Rules

Only Founders may modify platform configuration.

Configuration changes should be audited.

Changes should take effect without impacting historical records.

.....

Non-Functional Requirements

Cover the quality attributes expected of the platform, such as:

Performance
Accessibility (WCAG 2.1 AA target)
Security
Reliability
Scalability
Maintainability
MVP Scope

Define exactly what ships in the first release. This becomes the implementation baseline and helps prevent scope creep.

Future Scope

Capture explicitly deferred ideas, for example:

Multiple Workspace memberships (if postponed)
GitHub synchronization
Microsoft authentication
AI-assisted task recommendations
Mobile application
Real-time collaboration
Success Criteria

Summarize what success looks like for the MVP from both product and operational perspectives.

## Version History

| Version | Status | Notes |
|----------|--------|-------|
| 1.0 | Draft | PRD initialized. |
