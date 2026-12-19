# OMNIA implementation roadmap

Build one phase at a time. Update this checklist only after the relevant
acceptance checks have actually run. Do not treat planned capabilities
as implemented.

## Phase 0 — Inspect and plan

- [x] Inspect the existing backend, frontend, tests, and setup.
- [x] Document the modular-monolith architecture.
- [x] Document the initial threat model and security release gates.
- [x] Document current and proposed API contracts.
- [x] Document the PostgreSQL data model plan.
- [x] Record phase milestones and acceptance criteria.
- [x] Verify the local frontend/backend foundation remains runnable.

**Acceptance:** architecture and plans are documented; the current
development app builds and its API tests pass.

## Phase 1 — Foundation

- [ ] Add PostgreSQL connectivity and versioned migrations.
- [ ] Add authentication and organisation/tenant membership.
- [ ] Add structured, redacted logging and request correlation IDs.
- [ ] Add a development Docker Compose setup and health checks.
- [ ] Add integration tests for database migrations and tenant scoping.

**Acceptance:** frontend and API run locally with a migrated database;
health, migration, authentication, and tenant-isolation tests pass.

## Phase 2 — OMNIA Core

- [x] Define configuration-only profiles for Strategist, Researcher,
  Developer, Critic, Executor, Security Reviewer, File Manager, and Analyst.
- [ ] Implement intent intake and bounded task planning/state transitions.
- [ ] Implement a provider-independent model interface and Gemini adapter.
- [ ] Implement the coordinator and executable specialist workflow.
- [ ] Enforce step, retry, time, concurrency, and cost/token limits.
- [ ] Add task planning and error/recovery tests.

**Acceptance:** a simple request can be planned, assigned, executed,
reviewed, and summarized within defined limits.

## Phase 3 — Agent collaboration and memory

- [ ] Add typed coordinator-mediated agent messages.
- [ ] Add shared, private, and episodic memory with provenance/retention.
- [ ] Add permission checks, audit trail, and uncertainty reporting.
- [ ] Add tests for collaboration, retries, and memory-scope boundaries.

**Acceptance:** agents collaborate without crossing memory scopes or
exceeding task limits.

## Phase 4 — Agent Foundry

- [ ] Detect capability gaps and draft agent configurations.
- [ ] Validate configuration permissions and resource limits.
- [ ] Evaluate in a restricted environment before registration.
- [ ] Add versioning, disable, rollback, and retirement controls.

**Acceptance:** a failing or over-privileged configuration cannot be
registered.

## Phase 5 — Billing and Razorpay Test Mode

- [ ] Define plans, orders, payments, entitlements, licences, and audit.
- [ ] Implement server-priced Razorpay Test Mode order creation.
- [ ] Verify checkout signatures and raw-body webhook signatures using
  current official documentation.
- [ ] Make webhook processing idempotent and transactional.
- [ ] Issue a test entitlement/licence only after authoritative payment.
- [ ] Add admin-confirmed refund/cancellation behavior or explicitly
  keep those operations disabled.

**Acceptance:** one verified test payment grants exactly one entitlement;
forged success, invalid signature, duplicate event, wrong amount/order,
and invalid state transitions are rejected.

## Phase 6 — Activepieces

- [ ] Add signed, minimal post-commit events and delivery tracking.
- [ ] Add bounded retry and duplicate event handling.
- [ ] Add optional confirmation/licence notification flows.

**Acceptance:** duplicate events do not duplicate fulfilment, and an
Activepieces outage cannot alter authoritative payment/licence state.

## Phase 7 — Self-hosting and release

- [ ] Build production Docker images and deployment configuration.
- [ ] Document secrets, HTTPS, installation, upgrades, rollback,
  backup/restore, and licence activation/deactivation.
- [ ] Add dependency/image review and security tests.
- [ ] Run clean-install, recovery, and security acceptance tests.

**Acceptance:** a clean test server can install a release from the
documentation and operate a test licence without developer-only secrets.
