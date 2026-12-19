from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_root_returns_api_entrypoints() -> None:
    response = client.get("/")

    assert response.status_code == 200
    assert response.json() == {
        "service": "OMNIA",
        "status": "ok",
        "health": "/health",
        "docs": "/docs",
    }


def test_health_returns_ok() -> None:
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "OMNIA"}


def test_agent_catalog_is_configuration_only() -> None:
    response = client.get("/api/v1/agents")

    assert response.status_code == 200
    agents = response.json()
    assert {agent["id"] for agent in agents} == {
        "strategist",
        "researcher",
        "developer",
        "critic",
        "executor",
        "security",
        "file_manager",
        "analyst",
    }
    assert all(agent["execution_enabled"] is False for agent in agents)
    assert all(agent["allowed_tools"] == [] for agent in agents)
