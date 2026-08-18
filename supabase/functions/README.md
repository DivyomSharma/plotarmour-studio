# Supabase Edge Functions

Three functions, each triggered by a Database Webhook and sending mail via Resend.
None are part of the Vite build — deploy them with the Supabase CLI.

## Secrets (Edge Functions → Secrets)
- `RESEND_API_KEY` — a Resend API key. Sending domain `theplotarmour.xyz` must be
  verified in Resend so `careers@theplotarmour.xyz` can send.

## Deploy
```bash
supabase functions deploy send-approval-email
supabase functions deploy send-offer-email
supabase functions deploy send-completion-email
```

## Webhooks (Database → Webhooks)

| Function | Table | Event | Fires when |
| --- | --- | --- | --- |
| `send-approval-email` | `internship_applications` | **UPDATE** | `status` becomes `offered` — emails the candidate the `/intern/agreement` link. The function no-ops on any other transition, so an UPDATE webhook with no column filter is fine. |
| `send-offer-email` | `internship_agreements` | **INSERT** | An intern signs — emails the compiled, signed offer letter. |
| `send-completion-email` | `internship_completions` | **UPDATE** | Admin approval issues the completion certificate. |

Approving an application = setting its `status` to `offered` (the review is done in
the Supabase Table Editor). `send-approval-email` only sends on the transition
*into* `offered`, so re-saving an already-offered row does not re-send.

## The letterhead assets
The email HTML references `https://studio.theplotarmour.xyz/logo-mark.png` and
`/signature.png`. Both must be reachable at that host for the mail to render.
