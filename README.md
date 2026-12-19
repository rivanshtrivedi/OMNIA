# OMNIA

OMNIA is a modular multi-agent AI application. The current foundation provides a FastAPI backend, a React frontend, and eight configuration-only agent profiles. Agent execution and external tools are not enabled.

Project plans are in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md),
[docs/SECURITY.md](docs/SECURITY.md),
[docs/API_CONTRACTS.md](docs/API_CONTRACTS.md),
[docs/DATA_MODEL.md](docs/DATA_MODEL.md), and
[docs/ROADMAP.md](docs/ROADMAP.md). The optional development-only OpenAI
Docs MCP configuration is described in
[docs/OPENAI_DOCS_MCP.md](docs/OPENAI_DOCS_MCP.md). Authentication, PostgreSQL persistence,
agent execution, memory, billing, and external tool execution remain future work.

## Prerequisites

- Python 3.12+
- Node.js 20+

## Backend

```powershell
py -3.12 -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -e ".[test]"
uvicorn app.main:app --reload --host 127.0.0.1 --port 8001
```

The API root is `http://127.0.0.1:8001/`, health check is
`http://127.0.0.1:8001/health`, and API documentation is available at
`http://127.0.0.1:8001/docs`.

## Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

The frontend uses `http://127.0.0.1:8001` for the backend by default. To
use a different backend URL, set `VITE_API_BASE_URL` in `frontend/.env`.

## Tests

```powershell
pytest
```
