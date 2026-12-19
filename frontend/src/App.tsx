import { useEffect, useState } from "react";

type HealthStatus = {
  status: string;
  service: string;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8001";

export default function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [error, setError] = useState("");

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

        <div className="phase">
          <span>PHASE 0</span>
          <strong>Foundation</strong>
        </div>
      </section>
    </main>
  );
}
