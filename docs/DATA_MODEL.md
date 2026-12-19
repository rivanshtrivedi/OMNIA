# Data model plan

## Status

No database connection, migrations, or persistent customer models are
implemented in Phase 0. This plan targets ordinary PostgreSQL. Supabase
may host PostgreSQL but must not be required by application logic.
pgvector is optional and should be introduced only when semantic search
is implemented and evaluated.

## Common conventions

- Use UUID primary keys and UTC timestamps (`created_at`, `updated_at`).
- Every customer-owned row carries an `organisation_id` or is reachable
  only through an explicitly organisation-scoped parent.
- Enforce tenant scope in application queries and, where appropriate,
  PostgreSQL row-level security. Never rely on frontend filtering.
- Use foreign keys, unique constraints, and check constraints for
  integrity. Use migrations for schema changes.
- Store provider secrets only in deployment secrets, never in these
  tables. Store references/secret names only when required.
- Keep audit data append-only for normal application roles and redact
  credentials and sensitive payloads.
- Use transactions for multi-row state transitions.

## Core entities

| Entity | Important fields and relations | Notes |
|---|---|---|
| `organisations` | `id`, `name`, `created_at` | Tenant root |
| `users` | `id`, identity-provider subject/email, `created_at` | Avoid storing auth secrets |
| `organisation_memberships` | `organisation_id`, `user_id`, `role`, state | Unique membership; role checked server-side |
| `tasks` | `id`, `organisation_id`, requester, objective, criteria, status, limits, result, review status | State transitions validated |
| `task_steps` | `id`, `task_id`, agent config/version, dependencies, status, budget, evidence | Bounded and traceable units of work |
| `agent_configs` | `id`, `organisation_id`/scope, name, version, instructions, capabilities, tool grants, limits, enabled | Never self-authorizing |
| `agent_messages` | `id`, `task_id`, sender/recipient, typed payload, timestamp | Coordinator-mediated; validate payload |
| `memories` | `id`, organisation, scope, owner, content/reference, provenance, confidence, retention | Distinguish shared/private/episodic |
| `tool_approvals` | `id`, task/action, requester, approver, decision, expiry | Human approval with audit trail |
| `audit_logs` | actor, organisation, action, target, timestamp, correlation ID, safe metadata | Append-only operational evidence |

File metadata should be stored separately from file contents. File storage
must be private, tenant-scoped, size-limited, and subject to retention and
deletion policies.

## Billing and licensing entities (later phase)

| Entity | Important fields and constraints |
|---|---|
| `plans` | Code, display name, amount in minor currency units, currency, interval, limits, features, active; price is server-owned |
| `billing_customers` | Organisation and provider customer identifier; unique provider mapping |
| `billing_orders` | Organisation, plan, server-calculated amount/currency, internal status, provider order ID; unique provider order |
| `payments` | Order, provider payment ID, amount/currency, status, verification metadata; unique provider payment |
| `webhook_events` | Provider, event ID/type, received time, processing status, safe payload hash/reference; unique provider/event ID |
| `entitlements` | Organisation, plan/features, active interval, source payment/order | Issued only after authoritative payment verification |
| `licences` | Licence ID, edition, instance limit, enabled features, issue/expiry, state | Signed claims; signing key is not stored in customer instance |
| `licence_activations` | Licence, installation ID, activated/deactivated timestamps | Transfer/deactivation flow; no invasive device fingerprint |
| `refunds` | Payment, provider refund ID, amount, status, reason code | Admin-authorized and confirmed |
| `integration_deliveries` | Event ID/type, destination, attempts, next retry, delivery state | Optional automation cannot mutate payment truth |

Amounts use integer minor units and an explicit ISO currency code. Never
accept amount, currency, plan entitlements, or payment status as trusted
client input. Payment state changes and entitlement issuance must be
transactional and idempotent.

## Memory and privacy

Use explicit scope values such as `shared`, `private`, and `episodic`.
Private records require an owner agent/configuration and an authorization
check on every read. Shared memories require approval/provenance metadata.
Episodic records link to tasks and label claims as unverified until
reviewed. Define retention, export, and deletion behavior before storing
customer content.

## Migration and test plan

When persistence is introduced:

1. Select a migration tool and commit an initial schema migration.
2. Test migrations against a clean PostgreSQL instance and upgrade path.
3. Add constraints and transactional service tests for important state
   changes.
4. Add cross-organisation negative tests for each customer-owned entity.
5. Add backup/restore and migration rollback procedures before release.
