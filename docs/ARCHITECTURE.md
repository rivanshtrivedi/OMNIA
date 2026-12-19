# OMNIA architecture

## Status and scope

This is the Phase 0 architecture for the self-hosted-first OMNIA product.
The current application is only a development foundation: a React
frontend, a FastAPI API, environment-based configuration, and a health
check. Database persistence, authentication, agents, memory, payments,
and integrations are not implemented yet.

## Deployment shape

OMNIA starts as a modular monolith. A self-hosted installation runs the
web application and API as separate processes or containers and connects
to a customer-managed PostgreSQL database when persistence is introduced.
The model provider and optional workflow integrations are outbound
dependencies, not authorities for OMNIA's task, permission, payment, or
licence state.

```text
Browser
  -> React + TypeScript frontend
  -> FastAPI API
       -> PostgreSQL (planned; authoritative application state)
       -> Model provider adapter (planned)
       -> Approved tool adapters (planned; permission checked)
       -> Optional Activepieces delivery (planned; post-commit events)

Worker process/queue: deferred until a durable background workflow needs it.
```

Supabase may be used as managed PostgreSQL, but the application must not
depend on Supabase-only database behavior. pgvector is optional and is
deferred until semantic retrieval is required.

## Module boundaries

The implementation should grow within the existing Python `app` package
and React `frontend/src` tree. Modules communicate through typed
interfaces and application services; integrations must not own business
state.

| Area | Responsibility | Current status |
|---|---|---|
| API/config | HTTP entry point, request validation, CORS, environment settings | Minimal API and settings exist |
| Core | Intent, bounded planning, task graph, coordination, synthesis | Planned |
| Agents | Role configurations, registry, typed messages, specialist execution | Base interface and eight configuration-only profiles |
| Models | Provider interface and model routing | Provider interface only |
| Memory | Shared, private, episodic storage and scoped retrieval | Package placeholder |
| Tools/governance | Tool registry, permissions, approvals, audit, evaluation | Package placeholder |
| Execution | Bounded jobs, workers, isolated execution | Planned; no execution enabled |
| Billing/licensing | Plans, orders, entitlements, licensing and payment state | Not implemented |
| Integrations | Authenticated, minimal post-commit events | Not implemented |
| Frontend | Control centre and user-facing flows | Basic connectivity screen only |

## Task lifecycle

The future coordinator owns task state. A task records its objective,
success criteria, requester/organisation, limits, dependencies, assigned
agent, evidence, result, review status, and approval requirements.
Execution follows a bounded state machine:

```text
accepted -> planned -> running -> review -> completed
                        |          |
                        +-> failed +-> needs_approval
```

Retries, total steps, time, token/cost use, concurrency, and tool
permissions are bounded by server-side policy. The Critic can report
evidence and uncertainty but cannot grant permissions or approve its own
actions. The coordinator synthesizes only after review policy is met.

## Agent and memory boundaries

Agents are versioned configurations over provider adapters; they are not
independent privileged services. Communication uses typed messages
mediated by the coordinator. The initial roles include Strategist, Researcher, Developer, Critic, and
Executor, with Security Reviewer, File Manager, and Analyst profiles.
These profiles currently have no tools and are not executable agents.

Memory records carry organisation, scope, owner, provenance, creation
time, retention metadata, and verification/confidence status. Access
checks happen in application/database policy, not solely in prompts.
Private specialist memory is readable only by its owner and explicitly
authorized services. Retrieved content is untrusted input.

Agent Foundry may draft and evaluate configurations. It must not deploy
arbitrary production code, change policy, or grant permissions. A
configuration is registered only after policy validation and restricted
evaluation.

## External systems and payments

Model providers receive only the minimum task context required. Tool
adapters require explicit server-side permissions, and sensitive writes
require human approval. External data and tool output are treated as
untrusted.

Razorpay, if implemented, is Test Mode first. OMNIA's database remains
authoritative: client callbacks do not establish payment state, signed
webhooks are verified against the raw body, and idempotent committed
payment events are required before entitlements are issued. Activepieces
is an optional post-commit notification destination and cannot mark an
order paid or grant a licence.

## Configuration and deployment

Secrets are supplied at runtime through environment variables or a
deployment secret manager. They must not be built into frontend assets,
container images, prompts, logs, or repository files. Development ports
and startup commands are documented in the root README. Production
containers, database migrations, reverse proxy, backups, and upgrade
procedures are later milestones.

## Architecture decisions to revisit

- Add a durable queue only when a workflow requires work to survive API
  restarts.
- Add pgvector only with a measured retrieval use case.
- Select authentication, organisation membership, and authorization
  mechanics before exposing customer data.
- Select a supported isolation mechanism before enabling code execution.
- Review current official provider documentation before implementing
  model or payment adapters.
