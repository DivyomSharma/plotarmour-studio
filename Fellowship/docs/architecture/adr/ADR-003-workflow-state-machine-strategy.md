# ADR-003 — Workflow State Machine Strategy

Status: Accepted

Date: YYYY-MM-DD

---

# Context

The Fellowship contains several long-running workflows.

Examples include:

- Applications
- Builder Onboarding
- Workspace Membership
- Learning Requirements
- Certificates

These workflows progress through defined business states.

Representing them as unrestricted CRUD entities would scatter business rules throughout the application.

---

# Decision

Long-running workflows shall be modeled as finite state machines.

Each workflow:

- owns one current state
- defines explicit transitions
- validates transitions
- records transition history
- emits domain events when state changes

State transitions are business rules.

They are not UI concerns.

---

# Current Workflows

- Application
- Builder Onboarding

---

# Future Workflows

- Workspace Membership
- Learning Requirements
- Graduation
- Certificates

Additional workflows should follow this strategy unless there is a documented reason not to.

---

# Principles

Every workflow should:

- have one initial state
- define valid transitions
- define terminal states where appropriate
- reject invalid transitions
- maintain an immutable transition history
- expose its current state to the user interface

---

# Consequences

Benefits

- Centralized business logic
- Predictable workflows
- Easier testing
- Better auditing
- Consistent architecture

Trade-offs

- Additional implementation complexity
- Workflow changes require explicit state definitions