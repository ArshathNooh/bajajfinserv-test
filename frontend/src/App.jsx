import { useMemo, useState } from "react";
import HierarchyCard from "./components/HierarchyCard";
import SummaryCard from "./components/SummaryCard";

const API_BASE = "http://localhost:5000";
const SAMPLE = ["A->B", "A->C", "B->D", "A->B", "X->Y", "Y->Z", "Q->Q", "hello"];

const App = () => {
  const [input, setInput] = useState(SAMPLE.join("\n"));
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [result, setResult] = useState(null);
  const [showJson, setShowJson] = useState(false);

  const parsedData = useMemo(
    () =>
      input
        .split(/\n|,/)
        .map((line) => line.trim())
        .filter(Boolean),
    [input]
  );

  const submitRequest = async (event) => {
    event.preventDefault();
    setLoading(true);
    setApiError("");

    try {
      const response = await fetch(`${API_BASE}/bfhl`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: parsedData })
      });

      const json = await response.json();
      if (!response.ok) {
        throw new Error(json.error || json.message || "Request failed");
      }

      setResult(json);
    } catch (error) {
      setApiError(error.message || "Unexpected error");
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const copyResponse = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(JSON.stringify(result, null, 2));
  };

  return (
    <main className="page">
      <header className="hero">
        <h1>BFHL Hierarchy Visualizer</h1>
        <p>Paste graph edges and inspect trees, cycles, invalid entries, and summary stats.</p>
      </header>

      <section className="panel">
        <form onSubmit={submitRequest}>
          <label htmlFor="edges" className="field-label">
            Node edges (one per line or comma-separated)
          </label>
          <textarea
            id="edges"
            rows={9}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={"A->B\nA->C\nB->D"}
          />
          <div className="form-actions">
            <button type="submit" disabled={loading}>
              {loading ? "Analyzing..." : "Submit"}
            </button>
            <button type="button" className="ghost" onClick={() => setInput(SAMPLE.join("\n"))}>
              Load Example
            </button>
          </div>
        </form>
      </section>

      {apiError && <p className="error-banner">{apiError}</p>}

      {result && (
        <>
          <section className="panel">
            <div className="meta-grid">
              <p>
                <strong>User ID:</strong> {result.user_id}
              </p>
              <p>
                <strong>Email:</strong> {result.email_id}
              </p>
              <p>
                <strong>Roll Number:</strong> {result.college_roll_number}
              </p>
            </div>
          </section>

          <section className="panel">
            <h2>Summary</h2>
            <SummaryCard summary={result.summary} />
          </section>

          <section className="panel">
            <h2>Hierarchies</h2>
            <div className="result-grid">
              {result.hierarchies.map((item, index) => (
                <HierarchyCard key={`${item.root}-${index}`} item={item} />
              ))}
            </div>
          </section>

          <section className="panel split">
            <div>
              <h2>Invalid Entries</h2>
              {result.invalid_entries.length === 0 ? (
                <p className="muted">None</p>
              ) : (
                <ul className="tag-list">
                  {result.invalid_entries.map((entry, index) => (
                    <li key={`${entry}-${index}`}>{entry || "(empty)"}</li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <h2>Duplicate Edges</h2>
              {result.duplicate_edges.length === 0 ? (
                <p className="muted">None</p>
              ) : (
                <ul className="tag-list">
                  {result.duplicate_edges.map((edge) => (
                    <li key={edge}>{edge}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section className="panel">
            <div className="card-head">
              <h2>Raw Response</h2>
              <div className="form-actions">
                <button type="button" className="ghost" onClick={() => setShowJson((prev) => !prev)}>
                  {showJson ? "Hide JSON" : "Show JSON"}
                </button>
                <button type="button" className="ghost" onClick={copyResponse}>
                  Copy Response
                </button>
              </div>
            </div>
            {showJson && <pre className="json-block">{JSON.stringify(result, null, 2)}</pre>}
          </section>
        </>
      )}
    </main>
  );
};

export default App;
