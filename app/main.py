from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.agents.registry import AgentSummary, list_agent_summaries
from app.config import get_settings

settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    description="Modular foundation for the OMNIA multi-agent system.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/")
async def root() -> dict[str, str]:
    return {
        "service": settings.app_name,
        "status": "ok",
        "health": "/health",
        "docs": "/docs",
    }


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok", "service": settings.app_name}


@app.get("/api/v1/agents", response_model=list[AgentSummary])
async def list_agents() -> list[AgentSummary]:
    return list_agent_summaries()
