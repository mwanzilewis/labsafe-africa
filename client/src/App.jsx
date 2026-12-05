import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("landing");

  return (
    <div style={{ fontFamily: "Inter, Arial, sans-serif", background: "#f2f7ff", minHeight: "100vh" }}>
      {/* TOP NAV */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 20px", background: "white", position: "sticky", top: 0, zIndex: 10, boxShadow: "0 1px 10px rgba(0,0,0,0.08)" }}>
        <b style={{ fontSize: 20, color: "#0b5ed7" }}>🛡️ LabSafe <span style={{ color: "#111", fontWeight: 400 }}>Africa</span></b>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button onClick={() => setPage("landing")} style={btn(page === "landing")}>Landing</button>
          <button onClick={() => setPage("safety")} style={btn(page === "safety")}>Safety Dashboard</button>
          <button onClick={() => setPage("cqi")} style={btn(page === "cqi")}>CQI Dashboard</button>
        </div>
      </div>

      {page === "landing" && <Landing setPage={setPage} />}
      {page === "safety" && <SafetyDashboard />}
      {page === "cqi" && <CQIDashboard />}
    </div>
  );
}

function btn(active) {
  return { padding: "8px 14px", borderRadius: 20, border: "none", cursor: "pointer", background: active ? "#0b5ed7" : "#eef4ff", color: active ? "white" : "#0b5ed7", fontWeight: 600 };
}

function Landing({ setPage }) {
  return (
    <div style={{ background: "linear-gradient(180deg,#e8f1ff 0%, #d6e6ff 55%, #bcd8ff 100%)", padding: "40px 16px 60px", textAlign: "center", overflow: "hidden" }}>
      <h1 style={{ fontSize: 34, lineHeight: 1.15, margin: "10px 0" }}>Biosafety, Infection Control<br />& Lab Safety — <span style={{ color: "#0b5ed7" }}>In One App</span></h1>
      <p style={{ color: "#444", maxWidth: 600, margin: "0 auto 18px" }}>Risk assessments, incidents, HIRARC, permits, PPE & training for labs, clinics & hospitals in Africa.</p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <button onClick={() => setPage("safety")} style={{ background: "#0b5ed7", color: "white", border: "none", padding: "12px 20px", borderRadius: 25, fontWeight: 700 }}>Open Safety Dashboard →</button>
        <button onClick={() => setPage("cqi")} style={{ background: "white", border: "1px solid #cbd5e1", padding: "12px 20px", borderRadius: 25, fontWeight: 700 }}>View CQI Analytics</button>
      </div>

      {/* 5 PHONES */}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 12, marginTop: 36, flexWrap: "wrap" }}>
        {["Register", "Risk Score", "Biosafety Risk Assessment Tool", "Assessment", "Report"].map((t, i) => (
          <div key={t} style={{ width: 150, height: i === 2 ? 310 : 260, background: "white", borderRadius: 26, padding: 14, boxShadow: "0 18px 40px rgba(11,94,215,0.25)", border: "4px solid #111", textAlign: "left", transform: i === 2 ? "scale(1.08)" : "none" }}>
            <div style={{ width: 40, height: 6, background: "#111", borderRadius: 10, margin: "0 auto 12px" }} />
            <div style={{ fontSize: 11, color: "#0b5ed7", fontWeight: 800 }}>LABSAFE AFRICA</div>
            <b style={{ fontSize: 14, lineHeight: 1.2, display: "block", margin: "8px 0" }}>{t}</b>
            {i === 2 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {["🔬 Research", "🧪 Diagnostics", "🌍 Field Work", "🏥 Clinical"].map(x => <div key={x} style={{ background: "#eef4ff", padding: "10px", borderRadius: 12, fontSize: 12, fontWeight: 600 }}>{x}</div>)}
                <div style={{ background: "#0b5ed7", color: "white", textAlign: "center", padding: 10, borderRadius: 12, fontSize: 12, fontWeight: 700 }}>Start Assessment →</div>
              </div>
            ) : (
              <>
                <div style={{ height: 70, background: "#eef4ff", borderRadius: 12, marginBottom: 8 }} />
                <div style={{ height: 10, background: "#e5e7eb", borderRadius: 5, marginBottom: 6 }} />
                <div style={{ height: 10, background: "#e5e7eb", borderRadius: 5, width: "70%" }} />
                <div style={{ marginTop: 12, background: i % 2 ? "#22c55e" : "#f59e0b", color: "white", textAlign: "center", padding: 8, borderRadius: 10, fontSize: 11, fontWeight: 700 }}>{i % 2 ? "Low Risk" : "Medium Risk"}</div>
              </>
            )}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 40 }}>
        {[["⚠️", "Risk Assessment", "WHO biosafety checklists"], ["📋", "Incidents", "Report & track in real time"], ["🎓", "Training", "Certificates & compliance"]].map(([e, t, d]) => (
          <div key={t} style={{ background: "white", padding: 16, borderRadius: 16, width: 200, textAlign: "left" }}><div style={{ fontSize: 26 }}>{e}</div><b>{t}</b><div style={{ fontSize: 12, color: "#666" }}>{d}</div></div>
        ))}
      </div>
    </div>
  );
}

function SafetyDashboard() {
  const cards = [
    ["📄", "Incidents", "11", "Total", "#fee2e2"], ["🧪", "HIRARC", "10", "Total", "#fef3c7"],
    ["📋", "Work Permits", "16", "Total", "#dcfce7"], ["🎓", "Training", "4", "Certificates", "#dbeafe"],
    ["🦺", "PPE Inventory", "8", "Total Items", "#e9d5ff"],
  ];
  const actions = [
    ["Report Incident", "#ef4444"], ["Create Permit", "#f97316"], ["Chemicals", "#22c55e"],
    ["HIRARC", "#3b82f6"], ["PPE Issuance", "#a855f7"], ["Training", "#06b6d4"],
  ];
  return (
    <div style={{ display: "flex" }}>
      {/* SIDEBAR */}
      <div style={{ width: 210, background: "#0f172a", color: "white", padding: 16, minHeight: "100vh", display: "none" }} />
      <div style={{ flex: 1, padding: 16 }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
          {["Dashboard", "Incidents", "HIRARC", "Permits", "PPE", "Chemicals", "Training", "Equipment"].map((x, i) => <span key={x} style={{ background: i === 0 ? "#0b5ed7" : "white", color: i === 0 ? "white" : "#333", padding: "8px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600 }}>{x}</span>)}
        </div>
        <h2 style={{ margin: "6px 0" }}>Safety Dashboard</h2>
        <p style={{ color: "#666", fontSize: 13 }}>Welcome back — here is your lab safety overview today.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {cards.map(([e, t, n, s, c]) => (
            <div key={t} style={{ background: "white", borderRadius: 16, padding: 16, flex: "1 1 140px" }}>
              <div style={{ background: c, width: 42, height: 42, borderRadius: 10, display: "grid", placeItems: "center", fontSize: 20 }}>{e}</div>
              <div style={{ fontSize: 12, color: "#666", marginTop: 10 }}>{t} Total</div>
              <b style={{ fontSize: 26 }}>{n}</b><div style={{ fontSize: 12, color: "#888" }}>{s}</div>
            </div>
          ))}
        </div>

        <div style={{ background: "white", borderRadius: 16, padding: 16, marginTop: 14 }}>
          <b>Quick Actions</b>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
            {actions.map(([t, c]) => <button key={t} style={{ background: c, color: "white", border: "none", padding: "12px 16px", borderRadius: 12, fontWeight: 700, cursor: "pointer" }}>{t}</button>)}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 14 }}>
          <div style={{ background: "white", borderRadius: 16, padding: 16, flex: "1 1 280px" }}>
            <b>Incident Trends</b>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 140, marginTop: 14, borderBottom: "1px solid #eee" }}>
              {[30, 55, 40, 85, 60, 95, 70].map((h, i) => <div key={i} style={{ flex: 1, height: h, background: i === 5 ? "#ef4444" : "#3b82f6", borderRadius: "8px 8px 0 0" }} />)}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#888", marginTop: 6 }}><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
          </div>
          <div style={{ background: "white", borderRadius: 16, padding: 16, flex: "1 1 280px" }}>
            <b>Incident Distribution</b>
            {[["Spill", 80], ["Needlestick", 55], ["Exposure", 40], ["Equipment", 25]].map(([t, w]) => (
              <div key={t} style={{ marginTop: 14 }}><div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}><span>{t}</span><span>{w}%</span></div><div style={{ height: 10, background: "#eef2ff", borderRadius: 10, marginTop: 4 }}><div style={{ width: `${w}%`, height: 10, background: "#0b5ed7", borderRadius: 10 }} /></div></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CQIDashboard() {
  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ margin: "4px 0" }}>CQI Dashboard</h2>
      <p style={{ color: "#666", fontSize: 13 }}>Continuous Quality Improvement — Incident Analytics</p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {[[ "47", "Total Incidents", "#0b5ed7"], ["12", "Top Incident Type", "#f59e0b"], ["14", "Top Contributing Factor", "#ef4444"], ["6", "Peak Time (PM)", "#22c55e"]].map(([n, t, c]) => (
          <div key={t} style={{ background: "white", borderRadius: 16, padding: 16, flex: "1 1 150px", borderTop: `4px solid ${c}` }}><b style={{ fontSize: 28 }}>{n}</b><div style={{ fontSize: 12, color: "#666" }}>{t}</div></div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 14 }}>
        <div style={{ background: "white", borderRadius: 16, padding: 16, flex: "2 1 320px" }}>
          <b>Incident Trends Over Time</b>
          <div style={{ height: 150, marginTop: 12, background: "linear-gradient(180deg,#dbeafe 0%, #fef3c7 100%)", borderRadius: 12, display: "grid", placeItems: "center", color: "#555", fontSize: 13 }}>📈 Area Chart — Jan to Dec • Blue = Reports • Yellow = Resolved</div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#888", marginTop: 6 }}><span>Jan</span><span>Mar</span><span>Jun</span><span>Sep</span><span>Dec</span></div>
        </div>
        <div style={{ background: "white", borderRadius: 16, padding: 16, flex: "1 1 200px", textAlign: "center" }}>
          <b>Event Type</b>
          <div style={{ width: 110, height: 110, borderRadius: "50%", background: "conic-gradient(#0b5ed7 0% 68%, #facc15 68% 100%)", margin: "16px auto", display: "grid", placeItems: "center" }}><div style={{ width: 60, height: 60, background: "white", borderRadius: "50%", display: "grid", placeItems: "center", fontWeight: 800 }}>68%</div></div>
          <div style={{ fontSize: 12 }}>🔵 Near Miss 68% &nbsp; 🟡 Harm 32%</div>
        </div>
      </div>
      <div style={{ background: "white", borderRadius: 16, padding: 16, marginTop: 14 }}>
        <b>Top Incident Types</b>
        {[["Incorrect drug", 90], ["Incorrect dose", 75], ["Omitted medication", 60], ["Incorrect patient", 45], ["Incorrect route", 30]].map(([t, w]) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}><span style={{ width: 150, fontSize: 12 }}>{t}</span><div style={{ flex: 1, height: 12, background: "#eef2ff", borderRadius: 10 }}><div style={{ width: `${w}%`, height: 12, background: "#f59e0b", borderRadius: 10 }} /></div><span style={{ fontSize: 12 }}>{w}%</span></div>
        ))}
      </div>
    </div>
  );
}