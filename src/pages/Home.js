import { useEffect, useState } from "react";

const API = "http://localhost:4000/api";

export default function Home() {
  const [stats, setStats] = useState({ patients: "—", highRisk: "—", sessions: "—" });

  useEffect(() => {
    async function load() {
      try {
        const [pRes, cRes] = await Promise.all([
          fetch(`${API}/patients`),
          fetch(`${API}/ckd`),
        ]);
        const patients = pRes.ok ? await pRes.json() : [];
        const ckd      = cRes.ok ? await cRes.json() : [];
        setStats({
          patients: Array.isArray(patients) ? patients.length : "—",
          highRisk: Array.isArray(ckd) ? ckd.filter(r => r.risk_level === "High").length : "—",
          sessions: Array.isArray(ckd) ? ckd.length : "—",
        });
      } catch { /* keep defaults */ }
    }
    load();
  }, []);

  const stages = [
    { label: "Stage 1", egfr: "≥90",   pct: 92, color: "#0fba8c" },
    { label: "Stage 2", egfr: "60–89", pct: 75, color: "#3b82f6" },
    { label: "Stage 3", egfr: "30–59", pct: 48, color: "#f59e0b" },
    { label: "Stage 4", egfr: "15–29", pct: 24, color: "#f97316" },
    { label: "Stage 5", egfr: "<15",   pct: 8,  color: "#f05252" },
  ];

  const modules = [
    { icon: "🩺", title: "Doctor",              desc: "CKD stages, predictions and clinical recommendations",  pill: "Read-only",   pillCls: "pill-slate" },
    { icon: "📋", title: "Technician",          desc: "Input vitals, calculate eGFR and save to database",     pill: "Data entry",  pillCls: "pill-teal"  },
    { icon: "📈", title: "Dialysis Monitoring", desc: "Predict complications and track session parameters",    pill: "AI model",    pillCls: "pill-amber" },
    { icon: "🔔", title: "Alert System",        desc: "LSTM-based early detection of hypotension risk",        pill: "LSTM",        pillCls: "pill-red"   },
  ];

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "2.5rem 2rem" }}>

      {/* HERO */}
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <div style={{
          width: 64, height: 64, borderRadius: "50%",
          background: "var(--teal-glow)", border: "1px solid rgba(15,186,140,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 28, margin: "0 auto 1.25rem"
        }}>🫀</div>
        <h1 style={{ fontSize: "1.9rem", fontWeight: 600, marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>
          CKD Clinical Decision Support
        </h1>
        <p style={{ color: "var(--text-dim)", fontSize: "0.95rem", maxWidth: 480, margin: "0 auto" }}>
          AI-powered prediction and real-time monitoring for chronic kidney disease and dialysis complications
        </p>
      </div>

      {/* LIVE STATS */}
      <p className="section-label">Live overview</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: "2.5rem" }}>
        {[
          { num: stats.patients, label: "Patients",        pill: "Active",  pillCls: "pill-green" },
          { num: stats.highRisk, label: "High risk",       pill: "Alert",   pillCls: "pill-red"   },
          { num: stats.sessions, label: "Sessions logged", pill: "Total",   pillCls: "pill-slate" },
          { num: "94%",          label: "Model accuracy",  pill: "Stable",  pillCls: "pill-teal"  },
        ].map((s, i) => (
          <div key={i} className="card" style={{ padding: "1.25rem" }}>
            <p className="mono" style={{ fontSize: "1.8rem", fontWeight: 500, marginBottom: 4 }}>{s.num}</p>
            <p style={{ fontSize: "0.8rem", color: "var(--text-dim)", marginBottom: 10 }}>{s.label}</p>
            <span className={`pill ${s.pillCls}`}>{s.pill}</span>
          </div>
        ))}
      </div>

      {/* MODULES */}
      <p className="section-label">Modules</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12, marginBottom: "2.5rem" }}>
        {modules.map((m, i) => (
          <div key={i} className="card" style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
            <div style={{
              width: 40, height: 40, borderRadius: 10, flexShrink: 0,
              background: "var(--navy-3)", display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: 18
            }}>{m.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontWeight: 500, fontSize: "0.9rem" }}>{m.title}</span>
                <span className={`pill ${m.pillCls}`}>{m.pill}</span>
              </div>
              <p style={{ fontSize: "0.8rem", color: "var(--text-dim)", lineHeight: 1.5 }}>{m.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CKD STAGES */}
      <p className="section-label">CKD stages — eGFR reference</p>
      <div className="card" style={{ marginBottom: "2.5rem" }}>
        {stages.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: i < stages.length - 1 ? 14 : 0 }}>
            <span style={{ fontSize: "0.78rem", color: "var(--text-dim)", width: 56, flexShrink: 0 }}>{s.label}</span>
            <div style={{ flex: 1, height: 6, background: "var(--navy-3)", borderRadius: 4, overflow: "hidden" }}>
              <div style={{ width: `${s.pct}%`, height: "100%", background: s.color, borderRadius: 4 }} />
            </div>
            <span className="mono" style={{ fontSize: "0.75rem", color: "var(--text-dim)", width: 48, textAlign: "right" }}>{s.egfr}</span>
          </div>
        ))}
      </div>

      {/* GUIDANCE + ALERT */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: "2rem" }}>
        <div className="card" style={{ borderLeft: "3px solid var(--green)" }}>
          <p style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--green)", marginBottom: "0.75rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>Recommended</p>
          {["Stay well hydrated", "Monitor blood pressure daily", "Light regular exercise", "Low-sodium, low-potassium diet"].map((t, i) => (
            <p key={i} style={{ fontSize: "0.85rem", color: "var(--text-dim)", padding: "5px 0", borderBottom: "1px solid var(--border)" }}>{t}</p>
          ))}
        </div>
        <div className="card" style={{ borderLeft: "3px solid var(--red)" }}>
          <p style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--red)", marginBottom: "0.75rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>Avoid</p>
          {["Smoking and tobacco use", "Excess alcohol consumption", "Unsupervised NSAIDs/painkillers", "Ignoring symptoms or missed sessions"].map((t, i) => (
            <p key={i} style={{ fontSize: "0.85rem", color: "var(--text-dim)", padding: "5px 0", borderBottom: "1px solid var(--border)" }}>{t}</p>
          ))}
        </div>
      </div>

      {/* ALERT BANNER */}
      <div style={{
        background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.2)",
        borderRadius: 12, padding: "1rem 1.25rem", display: "flex", alignItems: "center", gap: 12
      }}>
        <span style={{ fontSize: 18 }}>⚡</span>
        <p style={{ fontSize: "0.875rem", color: "#f59e0b" }}>
          <strong>LSTM hypotension model is active —</strong> upload a dialysis session CSV on the Alert page for real-time risk predictions.
        </p>
      </div>

    </div>
  );
}