import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("landing");
  const [incidents, setIncidents] = useState([]);
  const [permits, setPermits] = useState([]);
  const [hirarc, setHirarc] = useState([]);
  const [ppe, setPpe] = useState([]);
  const [training, setTraining] = useState([]);
  const [chemicals, setChemicals] = useState([]);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ title: "", type: "", desc: "" });

  function submit() {
    if (!form.title) return alert("Please enter a title");
    const item = { ...form, date: new Date().toLocaleString() };
    if (modal === "Report Incident") setIncidents([item, ...incidents]);
    if (modal === "Create Permit") setPermits([item, ...permits]);
    if (modal === "HIRARC") setHirarc([item, ...hirarc]);
    if (modal === "PPE Issuance") setPpe([item, ...ppe]);
    if (modal === "Training") setTraining([item, ...training]);
    if (modal === "Chemicals") setChemicals([item, ...chemicals]);
    setForm({ title: "", type: "", desc: "" });
    setModal(null);
    alert("Saved! ✅ Count updated");
  }

  return (
    <div style={{ fontFamily: "Inter, Arial, sans-serif", background: "#f2f7ff", minHeight: "100vh" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 20px", background: "white", position: "sticky", top: 0, zIndex: 10, boxShadow: "0 1px 10px rgba(0,0,0,0.08)" }}>
        <b style={{ fontSize: 20, color: "#0b5ed7" }}>🛡️ LabSafe <span style={{ color: "#111", fontWeight: 400 }}>Africa</span></b>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button onClick={() => setPage("landing")} style={btn(page === "landing")}>Landing</button>
          <button onClick={() => setPage("safety")} style={btn(page === "safety")}>Safety Dashboard</button>
          <button onClick={() => setPage("cqi")} style={btn(page === "cqi")}>CQI Dashboard</button>
        </div>
      </div>

      {page === "landing" && <Landing setPage={setPage} />}
      {page === "safety" && <SafetyDashboard incidents={incidents} permits={permits} hirarc={hirarc} ppe={ppe} training={training} chemicals={chemicals} setModal={setModal} />}
      {page === "cqi" && <CQIDashboard incidents={incidents} permits={permits} />}

      {modal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "grid", placeItems: "center", zIndex: 50, padding: 16 }}>
          <div style={{ background: "white", borderRadius: 16, padding: 20, width: "100%", maxWidth: 400 }}>
            <h3 style={{ margin: "0 0 12px" }}>{modal}</h3>
            <label style={{ fontSize: 12, fontWeight: 700 }}>Title *</label>
            <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="e.g. Chemical spill in Lab 2" style={input} />
            <label style={{ fontSize: 12, fontWeight: 700 }}>Type / Category</label>
            <input value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} placeholder="e.g. Spill, Needlestick, Hot Work" style={input} />
            <label style={{ fontSize: 12, fontWeight: 700 }}>Description</label>
            <textarea value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} placeholder="What happened?" style={{ ...input, height: 70 }} />
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={submit} style={{ flex: 1, background: "#0b5ed7", color: "white", border: "none", padding: 12, borderRadius: 10, fontWeight: 700 }}>Save</button>
              <button onClick={() => setModal(null)} style={{ flex: 1, background: "#eef2ff", border: "none", padding: 12, borderRadius: 10, fontWeight: 700 }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const input = { width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", margin: "6px 0 12px", boxSizing: "border-box", fontSize: 14 };
function btn(active) { return { padding: "8px 14px", borderRadius: 20, border: "none", cursor: "pointer", background: active ? "#0b5ed7" : "#eef4ff", color: active ? "white" : "#0b5ed7", fontWeight: 600 }; }

function Landing({ setPage }) {
  return (
    <div style={{ background: "linear-gradient(180deg,#e8f1ff 0%, #d6e6ff 55%, #bcd8ff 100%)", padding: "40px 16px 60px", textAlign: "center" }}>
      <h1 style={{ fontSize: 34, lineHeight: 1.15 }}>Biosafety, Infection Control<br />& Lab Safety — <span style={{ color: "#0b5ed7" }}>In One App</span></h1>
      <p style={{ color: "#444", maxWidth: 600, margin: "0 auto 18px" }}>Start at zero. Every report you add updates your dashboard in real time.</p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <button onClick={() => setPage("safety")} style={{ background: "#0b5ed7", color: "white", border: "none", padding: "12px 20px", borderRadius: 25, fontWeight: 700 }}>Open Safety Dashboard →</button>
        <button onClick={() => setPage("cqi")} style={{ background: "white", border: "1px solid #cbd5e1", padding: "12px 20px", borderRadius: 25, fontWeight: 700 }}>View CQI Analytics</button>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 36, flexWrap: "wrap" }}>
        {["Register", "Risk Score", "Biosafety Risk Assessment Tool", "Assessment", "Report"].map((t, i) => (
          <div key={t} style={{ width: 150, height: i === 2 ? 310 : 260, background: "white", borderRadius: 26, padding: 14, boxShadow: "0 18px 40px rgba(11,94,215,0.25)", border: "4px solid #111", textAlign: "left" }}>
            <div style={{ width: 40, height: 6, background: "#111", borderRadius: 10, margin: "0 auto 12px" }} />
            <div style={{ fontSize: 11, color: "#0b5ed7", fontWeight: 800 }}>LABSAFE AFRICA</div>
            <b style={{ fontSize: 14, display: "block", margin: "8px 0" }}>{t}</b>
            {i === 2 ? <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>{["🔬 Research", "🧪 Diagnostics", "🌍 Field Work", "🏥 Clinical"].map(x => <div key={x} style={{ background: "#eef4ff", padding: 10, borderRadius: 12, fontSize: 12, fontWeight: 600 }}>{x}</div>)}<div onClick={() => setPage("safety")} style={{ background: "#0b5ed7", color: "white", textAlign: "center", padding: 10, borderRadius: 12, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Start Assessment →</div></div>
              : <><div style={{ height: 70, background: "#eef4ff", borderRadius: 12 }} /><div style={{ height: 10, background: "#e5e7eb", borderRadius: 5, marginTop: 10 }} /><div style={{ height: 10, background: "#e5e7eb", borderRadius: 5, width: "70%", marginTop: 6 }} /></>}
          </div>
        ))}
      </div>
    </div>
  );
}

function SafetyDashboard({ incidents, permits, hirarc, ppe, training, chemicals, setModal }) {
  const cards = [
    ["📄", "Incidents", incidents.length, "#fee2e2"], ["🧪", "HIRARC", hirarc.length, "#fef3c7"],
    ["📋", "Work Permits", permits.length, "#dcfce7"], ["🎓", "Training", training.length, "#dbeafe"],
    ["🦺", "PPE Inventory", ppe.length, "#e9d5ff"], ["🧴", "Chemicals", chemicals.length, "#dcfce7"],
  ];
  const actions = [["Report Incident", "#ef4444"], ["Create Permit", "#f97316"], ["Chemicals", "#22c55e"], ["HIRARC", "#3b82f6"], ["PPE Issuance", "#a855f7"], ["Training", "#06b6d4"]];
  return (
    <div style={{ padding: 16, maxWidth: 1000, margin: "0 auto" }}>
      <h2 style={{ margin: "6px 0" }}>Safety Dashboard</h2>
      <p style={{ color: "#666", fontSize: 13 }}>All values start at 0. Add a report and watch it grow.</p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {cards.map(([e, t, n, c]) => (
          <div key={t} style={{ background: "white", borderRadius: 16, padding: 16, flex: "1 1 140px" }}>
            <div style={{ background: c, width: 42, height: 42, borderRadius: 10, display: "grid", placeItems: "center", fontSize: 20 }}>{e}</div>
            <div style={{ fontSize: 12, color: "#666", marginTop: 10 }}>{t} Total</div>
            <b style={{ fontSize: 30 }}>{n}</b>
          </div>
        ))}
      </div>
      <div style={{ background: "white", borderRadius: 16, padding: 16, marginTop: 14 }}>
        <b>Quick Actions - All Buttons Work ✅</b>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
          {actions.map(([t, c]) => <button key={t} onClick={() => setModal(t)} style={{ background: c, color: "white", border: "none", padding: "12px 16px", borderRadius: 12, fontWeight: 700, cursor: "pointer" }}>{t}</button>)}
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 14 }}>
        <div style={{ background: "white", borderRadius: 16, padding: 16, flex: "1 1 300px" }}>
          <b>Recent Incidents ({incidents.length})</b>
          {incidents.length === 0 ? <p style={{ color: "#888", fontSize: 13 }}>No incidents yet. Click Report Incident to add one.</p> : incidents.map((x, i) => <div key={i} style={{ borderLeft: "4px solid #ef4444", padding: "8px 10px", background: "#fef2f2", borderRadius: 8, marginTop: 8 }}><b style={{ fontSize: 13 }}>{x.title}</b><div style={{ fontSize: 12, color: "#666" }}>{x.type} • {x.date}</div><div style={{ fontSize: 12 }}>{x.desc}</div></div>)}
        </div>
        <div style={{ background: "white", borderRadius: 16, padding: 16, flex: "1 1 300px" }}>
          <b>Recent Permits ({permits.length})</b>
          {permits.length === 0 ? <p style={{ color: "#888", fontSize: 13 }}>No permits yet. Click Create Permit to add one.</p> : permits.map((x, i) => <div key={i} style={{ borderLeft: "4px solid #f97316", padding: "8px 10px", background: "#fff7ed", borderRadius: 8, marginTop: 8 }}><b style={{ fontSize: 13 }}>{x.title}</b><div style={{ fontSize: 12, color: "#666" }}>{x.type} • {x.date}</div></div>)}
        </div>
      </div>
      <div style={{ background: "white", borderRadius: 16, padding: 16, marginTop: 14 }}>
        <b>Incident Trends - Live</b>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 120, marginTop: 14, borderBottom: "1px solid #eee" }}>
          {[0, 0, 0, 0, 0, 0, incidents.length].map((h, i) => <div key={i} style={{ flex: 1, height: Math.max(8, h * 20), background: i === 6 ? "#ef4444" : "#e5e7eb", borderRadius: "8px 8px 0 0" }} />)}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#888" }}><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Today</span></div>
      </div>
    </div>
  );
}

function CQIDashboard({ incidents, permits }) {
  const total = incidents.length + permits.length;
  return (
    <div style={{ padding: 16, maxWidth: 1000, margin: "0 auto" }}>
      <h2>CQI Dashboard</h2>
      <p style={{ color: "#666", fontSize: 13 }}>This updates automatically from what you report.</p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {[["47", "Total Incidents", "#0b5ed7"]].map(([n, t, c]) => null}
        {[[incidents.length, "Total Incidents", "#0b5ed7"], [incidents.length, "Top Incident Type", "#f59e0b"], [permits.length, "Total Permits", "#22c55e"], [total, "Total Reports", "#ef4444"]].map(([n, t, c]) => (
          <div key={t} style={{ background: "white", borderRadius: 16, padding: 16, flex: "1 1 150px", borderTop: `4px solid ${c}` }}><b style={{ fontSize: 28 }}>{n}</b><div style={{ fontSize: 12, color: "#666" }}>{t}</div></div>
        ))}
      </div>
      <div style={{ background: "white", borderRadius: 16, padding: 16, marginTop: 14 }}>
        <b>Top Incident Types</b>
        {incidents.length === 0 ? <p style={{ color: "#888", fontSize: 13 }}>No data yet - report an incident to see charts here.</p> : incidents.map((x, i) => <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 10 }}><span style={{ width: 160, fontSize: 12 }}>{x.title}</span><div style={{ flex: 1, height: 12, background: "#eef2ff", borderRadius: 10 }}><div style={{ width: "100%", height: 12, background: "#f59e0b", borderRadius: 10 }} /></div></div>)}
      </div>
    </div>
  );
}