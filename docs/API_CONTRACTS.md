# API contracts

## Current development API

The API is served by FastAPI at `http://127.0.0.1:8001` in the documented
local setup. Interactive OpenAPI documentation is available at `/docs`.
Responses are JSON. The current API is read-only and has no authentication
or customer data endpoints.

| Method | Path | Purpose | Response |
|---|---|---|---|
| `GET` | `/` | API entry point | `{"service":"OMNIA","status":"ok","health":"/health","docs":"/docs"}` |
| `GET` | `/health` | Process health check | `{"status":"ok","service":"OMNIA"}` |
| `GET` | `/docs` | FastAPI interactive API documentation | OpenAPI UI |

The frontend health card calls `GET {VITE_API_BASE_URL}/health`.
`VITE_API_BASE_URL` defaults to `http://127.0.0.1:8001` and can be set in
`frontend/.env`.

The API currently permits browser `GET` requests from the configured
frontend origin. CORS is not an authorization control. The default local
origin is `http://localhost:5173`.

`GET /api/v1/agents` returns the built-in agent profile catalog. This
endpoint is read-only and currently unauthenticated because the catalog
contains no customer data. Every profile reports `execution_enabled:
false` and an empty `allowed_tools` list. These are configuration-only
roles, not running AI agents.

FastAPI's standard 404 response applies to unknown paths. Future routes
must define request/response Pydantic schemas and explicit error behavior.

## Proposed API conventions

These are design constraints for future endpoints; they are not
implemented in Phase 0.

- Place customer API routes under `/api/v1`; preserve `/health` for
  liveness/readiness checks.
- Authenticate before resolving organisation-owned resources. Derive
  organisation scope from the authenticated principal, not a caller's
  arbitrary organisation ID.
- Use typed Pydantic request and response models. Reject unknown or
  invalid state transitions rather than silently accepting them.
- Use opaque UUID identifiers. Do not expose secrets or internal
  provider credentials in responses.
- Use consistent HTTP status codes: `201` for created resources, `202`
  for accepted background work, `401`/`403` for identity/authorization,
  `404` for inaccessible or missing records, `409` for state conflicts,
  and `422` for invalid request data.
- Require idempotency keys for retryable side-effecting requests such as
  checkout-order creation.
- Never accept client authority for payment status, price, entitlements,
  permissions, or tool approval.

## Planned route families

| Route family | Example paths | Access and state authority |
|---|---|---|
| Tasks | `POST /api/v1/tasks`, `GET /api/v1/tasks/{task_id}` | Authenticated member; org-scoped; coordinator owns transitions |
| Agents | `GET /api/v1/agents/{agent_id}` and future organisation-scoped agent management routes | Authenticated member; private configuration fields filtered |
| Approvals | `GET /api/v1/approvals`, `POST /api/v1/approvals/{id}/decision` | Authorized human; never an agent self-approval |
| Memory | `GET/POST /api/v1/memories` | Authenticated and scope-authorized; backend enforces private/shared boundaries |
| Billing | `GET /api/v1/plans`, `POST /api/v1/billing/orders` | Plan and amount loaded by server; secrets remain server-side |
| Checkout verification | `POST /api/v1/billing/orders/{id}/verify` | Provider signature verified by backend; not trusted from UI status |
| Webhooks | `POST /api/v1/webhooks/razorpay` | Raw body signature, replay/idempotency checks; no browser session assumed |
| Admin | `/api/v1/admin/...` | Explicit admin role, audit event, sensitive-action confirmation |

Route names and payloads are provisional. Define final schemas alongside
the feature and update this contract and tests together.

## Future task response shape

The following illustrates the intended shape only; it is not an active
endpoint contract yet:

```json
{
  "id": "opaque-task-id",
  "status": "accepted",
  "objective": "user-provided objective",
  "created_at": "UTC timestamp",
  "progress_url": "/api/v1/tasks/opaque-task-id"
}
```

Never return model provider secrets, another organisation's data, or
unredacted private agent memory.
