import { useState } from "react";

const API = "http://localhost:4000/api";

const stageInfo = [
  { s: 1, range: "≥ 90",  label: "Normal",   color: "#0fba8c", bg: "rgba(15,186,140,0.12)"  },
  { s: 2, range: "60–89", label: "Mild",     color: "#3b82f6", bg: "rgba(59,130,246,0.12)"  },
  { s: 3, range: "30–59", label: "Moderate", color: "#f59e0b", bg: "rgba(245,158,11,0.12)"  },
  { s: 4, range: "15–29", label: "Severe",   color: "#f97316", bg: "rgba(249,115,22,0.12)"  },
  { s: 5, range: "< 15",  label: "Failure",  color: "#f05252", bg: "rgba(240,82,82,0.12)"   },
];

export default function Technician() {
  const [data, setData] = useState({ name: "", age: "", gender: "", mrn: "", creatinine: "", bp: "" });
  const [result, setResult] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved]   = useState(false);

  const set = (key, val) => setData(d => ({ ...d, [key]: val }));

  const calculateEGFR = async () => {
    const age = parseInt(data.age);
    const creatinine = parseFloat(data.creatinine);
    if (!data.name || !age || !data.gender || !data.mrn || !creatinine || !data.bp) {
      alert("Fill all required fields"); return;
    }
    const k = data.gender === "female" ? 0.7 : 0.9;
    const a = data.gender === "female" ? -0.329 : -0.411;
    const egfr = 141 * Math.pow(Math.min(creatinine/k,1),a) * Math.pow(Math.max(creatinine/k,1),-1.209) * Math.pow(0.993,age);
    const rounded = Math.round(egfr);
    let stage, desc, dialysis;
    if (rounded>=90)      { stage=1; desc="Normal kidney function"; dialysis="Not required"; }
    else if (rounded>=60) { stage=2; desc="Mild reduction";         dialysis="Monitoring"; }
    else if (rounded>=30) { stage=3; desc="Moderate reduction";     dialysis="Weekly monitoring"; }
    else if (rounded>=15) { stage=4; desc="Severe reduction";       dialysis="2 times/week"; }
    else                  { stage=5; desc="Kidney failure";         dialysis="3 times/week"; }
    setResult({ egfr: rounded, stage, desc, dialysis }); setSaved(false);

    setSaving(true);
    try {
      await fetch(`${API}/patients`, { method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ name:data.name, mrn:data.mrn, age:parseInt(data.age), gender:data.gender }) });
      await fetch(`${API}/ckd`, { method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ patient:data.name, mrn:data.mrn, stage, egfr:rounded,
          creatinine:parseFloat(data.creatinine), bp:data.bp, dialysis, date:new Date().toISOString().split("T")[0] }) });
      setSaved(true);
    } catch { alert("Backend not reachable. Make sure server is running on port 4000."); }
    finally { setSaving(false); }
  };

  const cfg = result ? (stageInfo.find(s => s.s === result.stage) || stageInfo[4]) : null;

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "2.5rem 2rem" }}>
      <div className="page-header">
        <h1>Technician Portal</h1>
        <p>Enter patient vitals to calculate eGFR and determine CKD stage</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

        {/* FORM */}
        <div className="card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <p className="section-label">Patient information</p>

          <input className="input" placeholder="Patient full name" value={data.name}
            onChange={e => set("name", e.target.value)} />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <input className="input" placeholder="Age" type="number" value={data.age}
              onChange={e => set("age", e.target.value)} />
            <select className="input" value={data.gender} onChange={e => set("gender", e.target.value)}>
              <option value="">Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <input className="input" placeholder="Medical Record Number (MRN)" value={data.mrn}
            onChange={e => set("mrn", e.target.value)} />

          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 14 }}>
            <p className="section-label">Lab values</p>
          </div>

          <input className="input" placeholder="Serum Creatinine (mg/dL)" type="number" step="0.01"
            value={data.creatinine} onChange={e => set("creatinine", e.target.value)} />

          <input className="input" placeholder="Blood Pressure (e.g. 120/80)" value={data.bp}
            onChange={e => set("bp", e.target.value)} />

          <button className="btn" onClick={calculateEGFR} disabled={saving}
            style={{ marginTop: 4 }}>
            {saving ? "Saving…" : "Calculate eGFR & CKD Stage"}
          </button>

          {saved && (
            <div style={{ background:"rgba(16,185,129,0.08)", border:"1px solid rgba(16,185,129,0.2)",
              borderRadius:10, padding:"0.75rem 1rem", fontSize:"0.85rem", color:"#10b981", textAlign:"center" }}>
              ✔ Saved — Doctor's dashboard updated
            </div>
          )}
        </div>

        {/* RESULT */}
        <div className="card" style={{ display:"flex", flexDirection:"column" }}>
          {!result ? (
            <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", color:"var(--text-dim)", gap:12 }}>
              <span style={{ fontSize: 40 }}>🧮</span>
              <p style={{ fontSize:"0.9rem" }}>Enter patient data to see results</p>
            </div>
          ) : (
            <>
              <p className="section-label">Result</p>

              {/* eGFR big number */}
              <div style={{ textAlign:"center", padding:"1.5rem 0", borderBottom:"1px solid var(--border)", marginBottom:"1.25rem" }}>
                <p style={{ fontSize:"0.75rem", color:"var(--text-dim)", marginBottom:4, textTransform:"uppercase", letterSpacing:"0.08em" }}>eGFR score</p>
                <p className="mono" style={{ fontSize:"3rem", fontWeight:500, color:"var(--teal)", lineHeight:1 }}>{result.egfr}</p>
                <p style={{ fontSize:"0.8rem", color:"var(--text-dim)", marginTop:4 }}>mL/min/1.73m²</p>

                <div style={{ display:"flex", gap:10, justifyContent:"center", marginTop:"1rem" }}>
                  <span style={{ background:cfg.bg, color:cfg.color, padding:"4px 14px", borderRadius:99, fontSize:"0.82rem", fontWeight:500 }}>
                    Stage {result.stage} — {cfg.label}
                  </span>
                </div>

                <p style={{ color:"var(--text-dim)", fontSize:"0.85rem", marginTop:8 }}>{result.desc}</p>
                <p style={{ fontWeight:500, fontSize:"0.9rem", marginTop:4, color: result.stage >= 4 ? "var(--red)" : "var(--text)" }}>
                  Dialysis: {result.dialysis}
                </p>
              </div>

              {/* Stage reference */}
              <p className="section-label">Stage reference</p>
              <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                {stageInfo.map(row => (
                  <div key={row.s} style={{
                    display:"flex", alignItems:"center", justifyContent:"space-between",
                    padding:"7px 10px", borderRadius:8,
                    background: result.stage === row.s ? row.bg : "transparent",
                    border: result.stage === row.s ? `1px solid ${row.color}40` : "1px solid transparent",
                  }}>
                    <span style={{ color:row.color, fontSize:"0.78rem", fontWeight:500, minWidth:60 }}>Stage {row.s}</span>
                    <span className="mono" style={{ fontSize:"0.78rem", color:"var(--text-dim)" }}>{row.range} mL/min</span>
                    <span style={{ fontSize:"0.78rem", color: result.stage===row.s ? row.color : "var(--text-dim)" }}>{row.label}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}