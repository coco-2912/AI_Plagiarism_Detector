import React, { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [explanation, setExplanation] = useState([]);
  const [decision, setDecision] = useState("");

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();

      // ✅ existing feature
      setResult(data.probability);

      // ✅ NEW (without breaking anything)
      setDecision(data.decision);
      setExplanation(data.explanation);

    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0f1c",
        color: "#fff",
        fontFamily: "Inter, sans-serif",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ width: "650px" }}>
        <h1 style={{ fontSize: "32px", marginBottom: "10px" }}>
          AI Plagiarism Detector
        </h1>

        <p style={{ color: "#7f8fa6", marginBottom: "25px" }}>
          Analyze text using XGBoost model
        </p>

        {/* Card */}
        <div
          style={{
            padding: "25px",
            borderRadius: "16px",
            border: "1px solid rgba(0,255,200,0.2)",
            background: "rgba(255,255,255,0.02)",
            boxShadow: "0 0 20px rgba(0,255,200,0.05)",
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          <textarea
            rows="6"
            placeholder="Paste your text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{
              width: "100%",
              padding: "14px",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "#0f172a",
              color: "#fff",
              outline: "none",
              fontSize: "14px",
              resize: "none",
              boxSizing: "border-box",
            }}
          />

          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "none",
              background: loading
                ? "#444"
                : "linear-gradient(90deg, #00ffc8, #00bfff)",
              color: "#000",
              fontWeight: "600",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "0.2s",
            }}
          >
            {loading ? "Analyzing..." : "Analyze Text"}
          </button>

          {result !== null && (
            <div
              style={{
                marginTop: "10px",
                padding: "15px",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.03)",
              }}
            >
              {/* ✅ keep existing UI logic */}
              <h2
                style={{
                  color: result > 0.5 ? "#ff6b6b" : "#00ffc8",
                  fontSize: "18px",
                }}
              >
                {decision
                  ? decision
                  : result > 0.5
                  ? "AI Generated 🤖"
                  : "Human Written 👤"}
              </h2>

              <p style={{ color: "#aaa", marginTop: "8px" }}>
                Probability of AI : {(result * 100).toFixed(2)}%
              </p>

              {/* ✅ NEW: WHY section */}
              {explanation.length > 0 && (
                <div style={{ marginTop: "15px" }}>
                  <h3 style={{ color: "#bbb", marginBottom: "8px" }}>
                    Why this result?
                  </h3>

                  {explanation.map((item, index) => (
                    <p
                      key={index}
                      style={{
                        color: "#ccc",
                        fontSize: "14px",
                        marginBottom: "4px",
                      }}
                    >
                      • {item}
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;