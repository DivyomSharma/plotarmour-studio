# ADR-002 — Authentication Strategy

Status: Accepted

Date: YYYY-MM-DD

---

# Context

The Fellowship supports multiple user roles throughout a single user journey.

A person may progress from:

Visitor

↓

Applicant

↓

Builder

↓

Founder

The platform must support this progression without requiring multiple accounts or fragmented identities.

Authentication should remain independent from authorization.

---

# Decision

The platform will use a single identity model.

Each person owns one account for their lifetime within the Fellowship.

Authentication establishes identity.

Authorization determines access through assigned roles.

The platform will expose a single authentication entry point:

```
/auth
```

The interface supports two authentication methods:

- Continue with Google
- Continue with Email

Google is the primary authentication provider.

Email remains fully supported.

Additional providers may be added without changing the authentication experience.

---

# Principles

Authentication should:

- establish identity
- remain provider-agnostic
- support future providers
- remain independent from authorization

Roles determine permissions.

Accounts do not.

---

# Consequences

Benefits

- Single account throughout the Fellowship
- Simplified authentication experience
- Extensible provider model
- Cleaner authorization model

Trade-offs

- Role management becomes more important.
- Authentication providers must map to the same user identity.