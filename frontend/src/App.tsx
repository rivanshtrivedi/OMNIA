import { useEffect, useState } from "react";

type HealthStatus = {
  status: string;
  service: string;
};

type AgentSummary = {
  id: string;
  name: string;
  description: string;
  capabilities: string[];
  allowed_tools: string[];
  execution_enabled: boolean;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8001";

export default function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [error, setError] = useState("");
  const [agents, setAgents] = useState<AgentSummary[]>([]);
  const [agentsError, setAgentsError] = useState("");

  useEffect(() => {
    fetch(`${apiBaseUrl}/health`)
      .then(async (response) => {
        if (!response.ok) throw new Error(`Backend returned ${response.status}`);
        return (await response.json()) as HealthStatus;
      })
      .then(setHealth)
      .catch((reason: unknown) => {
        setError(reason instanceof Error ? reason.message : "Could not reach the backend");
      });

    fetch(`${apiBaseUrl}/api/v1/agents`)
      .then(async (response) => {
        if (!response.ok) throw new Error(`Agent catalog returned ${response.status}`);
        return (await response.json()) as AgentSummary[];
      })
      .then(setAgents)
      .catch((reason: unknown) => {
        setAgentsError(reason instanceof Error ? reason.message : "Could not load agent profiles");
      });
  }, []);

  return (
    <main className="shell">
      <section className="control-panel">
        <div className="eyebrow">UNIFIED INTELLIGENCE ECOSYSTEM</div>
        <h1>OMNIA</h1>
        <p className="subtitle">Coordinated minds. Shared knowledge. Verified execution.</p>

        <div className="status-card" aria-live="polite">
          <span className={`status-dot ${health ? "online" : error ? "offline" : ""}`} />
          {health ? (
            <div>
              <strong>{health.service}</strong>
              <span>Backend {health.status}</span>
            </div>
          ) : error ? (
            <div>
              <strong>Backend unavailable</strong>
              <span>{error}</span>
            </div>
          ) : (
            <div>
              <strong>Connecting</strong>
              <span>Checking backend health...</span>
            </div>
          )}
        </div>

        <section className="agents-section" aria-labelledby="agents-heading">
          <div className="agents-heading">
            <div>
              <div className="eyebrow">SPECIALIST NETWORK</div>
              <h2 id="agents-heading">Agent profiles</h2>
            </div>
            <span className="execution-note">Execution disabled</span>
          </div>

          {agentsError ? (
            <p className="agents-message" role="alert">{agentsError}</p>
          ) : agents.length ? (
            <div className="agent-grid">
              {agents.map((agent) => (
                <article className="agent-card" key={agent.id}>
                  <div className="agent-card-heading">
                    <h3>{agent.name}</h3>
                    <span>{agent.id.replaceAll("_", " ")}</span>
                  </div>
                  <p>{agent.description}</p>
                  <div className="capabilities">
                    {agent.capabilities.map((capability) => (
                      <span key={capability}>{capability.replaceAll("_", " ")}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="agents-message">Loading agent profiles...</p>
          )}
        </section>

        <div className="phase">
          <span>PHASE 0</span>
          <strong>Foundation</strong>
        </div>
      </section>
    </main>
  );
}
