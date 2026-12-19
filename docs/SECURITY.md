# Security and threat model

## Scope and current posture

This is a Phase 0 threat model, not a security certification. The current
application has a minimal read-only API, static agent profiles, and a
frontend. It has no authentication, tenant data, database, model calls,
tools, payment processing, webhook handling, or code execution. Agent
profiles have no allowed tools and cannot execute. Do not deploy it as a
customer-facing production service.

## Assets

- Model, payment, integration, and licence-signing credentials.
- Customer identities, organisation records, tasks, files, and memory.
- Agent configurations, tool permissions, approvals, and audit records.
- Payment orders, provider events, entitlements, and licence activations.
- Availability and integrity of each self-hosted installation.

## Trust boundaries

1. Browser to API: all input is untrusted; the browser is not an authority
   for identity, permissions, prices, payment state, or task completion.
2. API to model provider: prompts and returned content cross an external
   boundary; return values are untrusted and may contain prompt injection.
3. API to tools/execution: tool inputs can cause external side effects or
   access data; enforce allowlists, permissions, limits, and approvals in
   server code.
4. Organisation boundary: every customer-owned record must be scoped by
   an authenticated organisation; identifiers supplied by a client do
   not establish access.
5. Payment provider to webhook: requests are untrusted until their raw
   body signature is verified; duplicate and out-of-order events are
   expected.
6. OMNIA to automation: outbound notifications receive only minimal,
   authenticated events after OMNIA commits authoritative state.

## Threats and required controls

| Threat | Required controls | Status |
|---|---|---|
| Secret leakage | Runtime secret store; no client exposure; redact logs; scan release images | Only placeholder env examples exist |
| Broken authentication/authorization | Server-side identity, role checks, least privilege, rate limits | Not implemented |
| Cross-tenant data access | Organisation-scoped queries and database policies; negative isolation tests | Not implemented |
| Prompt injection in files, web pages, or tool output | Treat retrieved content as data; isolate instructions; require policy checks for actions | No retrieval or tools exist |
| Unauthorized external side effects | Tool allowlists, per-action permissions, human approval, audit records | Execution remains inactive |
| Unsafe generated code | Isolated, resource-limited sandbox with no ambient host access | No code execution exists |
| Unbounded agent loops or costs | Step, retry, time, token/cost, concurrency limits enforced by backend | No agent runner exists |
| Forged or replayed payment event | Verify exact raw-body signature, event ID uniqueness, idempotent transactions, reconciliation | Payments are not implemented |
| Forged checkout success or amount | Server-derived plan price and server-side provider signature/order checks | Payments are not implemented |
| Licence forgery or signing-key theft | Sign only on trusted licensing service; ship verification key only; rotate keys | Licensing is not implemented |
| Webhook/automation abuse | Authentication, replay protection, minimal payloads, bounded retries | Integrations are not implemented |
| Denial of service | Rate limits, request/body limits, timeouts, resource limits, health monitoring | Not implemented |
| Supply-chain compromise | Pin/review dependencies, audit releases, build from reproducible inputs where feasible | Development dependencies installed; release review pending |

## Security invariants

- The model is never the enforcement point for permissions.
- Agents cannot raise their own privileges, edit policy, or approve their
  own sensitive actions.
- Only authoritative backend transitions can change payment or licence
  state.
- No payment credentials, card numbers, CVVs, UPI PINs, or secrets are
  stored or sent to agents or workflow automation.
- Private memory is not implicitly shared with other agents.
- Audit events exclude credentials and unnecessary sensitive payloads.
- External integrations are optional; their outage cannot corrupt
  authoritative OMNIA state.

## Release gates

Before customer data or external writes are enabled, implement
authentication and organisation scoping, permission and approval checks,
audit logging, resource limits, and security tests. Before payments are
enabled, use Razorpay Test Mode and pass forged callback, invalid
signature, duplicate event, wrong amount/order, and retry tests. Before
code execution is enabled, demonstrate isolation and resource limits.
Before a public release, review the threat model and dependency/image
scanning results.

Report security gaps explicitly; do not imply that this Phase 0
foundation satisfies production security requirements.
