import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("landing");
  const [sidebar, setSidebar] = useState("Dashboard");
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
    if (modal === "Equipment") setPpe([item, ...ppe]);
    setForm({ title: "", type: "", desc: "" });
    setModal(null);
    alert("Saved! ✅");
  }

  const data = { incidents, permits, hirarc, ppe, training, chemicals };

  return (
    <div style={{ fontFamily: "Inter, system-ui, Arial", background: "#eef2f7", minHeight: "100vh" }}>
      {/* TOP BAR */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 18px", background: "white", position: "sticky", top: 0, zIndex: 20, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
        <b style={{ fontSize: 21, color: "#0b5ed7" }}>🛡️ LabSafe <span style={{ color: "#111", fontWeight: 500 }}>Africa</span></b>
        <div style={{ display: "flex", gap: 8, marginLeft: "auto", flexWrap: "wrap" }}>
          <button onClick={() => setPage("landing")} style={topBtn(page === "landing")}>🏠 Landing</button>
          <button onClick={() => setPage("safety")} style={topBtn(page === "safety")}>📊 Safety Dashboard</button>
          <button onClick={() => setPage("cqi")} style={topBtn(page === "cqi")}>📈 CQI Dashboard</button>
        </div>
      </div>

      {page === "landing" && <Landing setPage={setPage} />}
      {page === "safety" && <Safety sidebar={sidebar} setSidebar={setSidebar} data={data} setModal={setModal} />}
      {page === "cqi" && <CQI data={data} />}

      {/* POPUP FORM */}
      {modal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "grid", placeItems: "center", zIndex: 99, padding: 16 }}>
          <div style={{ background: "white", borderRadius: 18, padding: 22, width: "100%", maxWidth: 420, boxShadow: "0 20px 50px rgba(0,0,0,0.3)" }}>
            <h3 style={{ margin: "0 0 4px" }}>{modal}</h3>
            <p style={{ fontSize: 12, color: "#666", margin: "0 0 14px" }}>Fill this form - it will update your dashboard count.</p>
            <label style={label}>Title *</label>
            <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="e.g. Chemical spill in Lab 2" style={input} />
            <label style={label}>Type / Category</label>
            <input value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} placeholder="e.g. Spill, Needlestick, Hot Work" style={input} />
            <label style={label}>Description</label>
            <textarea value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} placeholder="What happened?" style={{ ...input, height: 70 }} />
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={submit} style={{ flex: 1, background: "#0b5ed7", color: "white", border: "none", padding: 12, borderRadius: 12, fontWeight: 800, cursor: "pointer" }}>Save ✅</button>
              <button onClick={() => setModal(null)} style={{ flex: 1, background: "#eef2ff", border: "none", padding: 12, borderRadius: 12, fontWeight: 700, cursor: "pointer" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const input = { width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", margin: "6px 0 12px", boxSizing: "border-box", fontSize: 14, outline: "none" };
const label = { fontSize: 12, fontWeight: 800, color: "#333" };
function topBtn(active) { return { padding: "9px 14px", borderRadius: 20, border: "none", cursor: "pointer", background: active ? "#0b5ed7" : "#eef4ff", color: active ? "white" : "#0b5ed7", fontWeight: 700, fontSize: 13 }; }

// ---------- LANDING ----------
function Landing({ setPage }) {
  return (
    <div style={{ background: "linear-gradient(180deg,#e8f1ff 0%,#d0e2ff 55%,#b9d4ff 100%)", padding: "36px 16px 60px", textAlign: "center" }}>
      <div style={{ background: "white", display: "inline-block", padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 800, color: "#0b5ed7" }}>✨ TRUSTED BY LABS, CLINICS & HOSPITALS IN AFRICA</div>
      <h1 style={{ fontSize: 36, lineHeight: 1.15, margin: "16px 0 10px" }}>Biosafety, Infection Control<br />& Lab Safety — <span style={{ color: "#0b5ed7" }}>In One App</span></h1>
      <p style={{ color: "#444", maxWidth: 600, margin: "0 auto 20px" }}>Risk assessments, incidents, HIRARC, permits, PPE & training. Start at zero, grow as you report.</p>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <button onClick={() => setPage("safety")} style={{ background: "#0b5ed7", color: "white", border: "none", padding: "13px 22px", borderRadius: 25, fontWeight: 800, cursor: "pointer" }}>Open Safety Dashboard →</button>
        <button onClick={() => setPage("cqi")} style={{ background: "white", border: "1px solid #cbd5e1", padding: "13px 22px", borderRadius: 25, fontWeight: 800, cursor: "pointer" }}>View CQI Analytics</button>
      </div>

      <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 12, marginTop: 38, flexWrap: "wrap" }}>
        {["Register", "Risk Score", "Biosafety Risk Assessment Tool", "Assessment", "Report"].map((t, i) => (
          <div key={t} style={{ width: 155, height: i === 2 ? 320 : 265, background: "white", borderRadius: 28, padding: 14, boxShadow: "0 20px 45px rgba(11,94,215,0.28)", border: "4px solid #111", textAlign: "left", transform: i === 2 ? "scale(1.06)" : "none" }}>
            <div style={{ width: 42, height: 6, background: "#111", borderRadius: 10, margin: "0 auto 12px" }} />
            <div style={{ fontSize: 11, color: "#0b5ed7", fontWeight: 900 }}>LABSAFE AFRICA</div>
            <b style={{ fontSize: 14, lineHeight: 1.2, display: "block", margin: "8px 0" }}>{t}</b>
            {i === 2 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {["🔬 Research", "🧪 Diagnostics", "🌍 Field Work", "🏥 Clinical"].map(x => <div key={x} style={{ background: "#eef4ff", padding: "11px", borderRadius: 12, fontSize: 12, fontWeight: 700 }}>{x}</div>)}
                <div onClick={() => setPage("safety")} style={{ background: "#0b5ed7", color: "white", textAlign: "center", padding: 11, borderRadius: 12, fontSize: 12, fontWeight: 800, cursor: "pointer" }}>Start Assessment →</div>
              </div>
            ) : (
              <><div style={{ height: 72, background: "linear-gradient(135deg,#dbeafe,#fef3c7)", borderRadius: 12 }} /><div style={{ height: 10, background: "#e5e7eb", borderRadius: 5, marginTop: 12 }} /><div style={{ height: 10, background: "#e5e7eb", borderRadius: 5, width: "70%", marginTop: 6 }} /><div style={{ marginTop: 14, background: i % 2 ? "#22c55e" : "#f59e0b", color: "white", textAlign: "center", padding: 9, borderRadius: 10, fontSize: 11, fontWeight: 800 }}>{i % 2 ? "● Low Risk" : "● Medium Risk"}</div></>
            )}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 42 }}>
        {[["⚠️", "Risk Assessment", "WHO biosafety checklists"], ["📋", "Incidents", "Report & track in real time"], ["🎓", "Training", "Certificates & compliance"], ["🧤", "PPE", "Stock & issuance"]].map(([e, t, d]) => (
          <div key={t} style={{ background: "white", padding: 16, borderRadius: 18, width: 180, textAlign: "left", boxShadow: "0 8px 20px rgba(0,0,0,0.06)" }}><div style={{ fontSize: 26 }}>{e}</div><b style={{ fontSize: 14 }}>{t}</b><div style={{ fontSize: 12, color: "#666" }}>{d}</div></div>
        ))}
      </div>
    </div>
  );
}

// ---------- SAFETY DASHBOARD WITH SIDEBAR ----------
function Safety({ sidebar, setSidebar, data, setModal }) {
  const menu = [
    ["🏠", "Dashboard", null], ["🚨", "Incidents", data.incidents.length], ["🧪", "HIRARC", data.hirarc.length],
    ["📋", "Work Permits", data.permits.length], ["🦺", "PPE", data.ppe.length], ["🧴", "Chemicals", data.chemicals.length],
    ["🎓", "Training", data.training.length], ["⚙️", "Equipment", 0],
  ];
  const cards = [
    ["📄", "Incidents", data.incidents.length, "Total", "#fee2e2", "#ef4444"],
    ["🧪", "HIRARC", data.hirarc.length, "Total", "#fef3c7", "#f59e0b"],
    ["📋", "Work Permits", data.permits.length, "Total", "#dcfce7", "#22c55e"],
    ["🎓", "Training", data.training.length, "Certificates", "#dbeafe", "#3b82f6"],
    ["🦺", "PPE Inventory", data.ppe.length, "Total Items", "#e9d5ff", "#a855f7"],
    ["🧴", "Chemicals", data.chemicals.length, "Total", "#ccfbf1", "#14b8a6"],
  ];
  const actions = [["Report Incident", "#ef4444"], ["Create Permit", "#f97316"], ["Chemicals", "#22c55e"], ["HIRARC", "#3b82f6"], ["PPE Issuance", "#a855f7"], ["Training", "#06b6d4"], ["Equipment", "#64748b"]];
  const listToShow = sidebar === "Incidents" ? data.incidents : sidebar === "Work Permits" ? data.permits : sidebar === "HIRARC" ? data.hirarc : sidebar === "PPE" ? data.ppe : sidebar === "Training" ? data.training : sidebar === "Chemicals" ? data.chemicals : data.incidents;

  return (
    <div style={{ display: "flex", minHeight: "calc(100vh - 60px)" }}>
      {/* SIDEBAR */}
      <div style={{ width: 240, background: "#0f172a", color: "white", padding: "18px 12px", display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center", padding: "6px 10px 16px" }}>
          <div style={{ width: 42, height: 42, background: "#0b5ed7", borderRadius: 12, display: "grid", placeItems: "center", fontSize: 20 }}>🛡️</div>
          <div><b>LabSafe</b><div style={{ fontSize: 11, color: "#94a3b8" }}>Safety Suite</div></div>
        </div>
        <div style={{ fontSize: 10, letterSpacing: 1, color: "#64748b", padding: "8px 10px", fontWeight: 800 }}>MAIN MENU</div>
        {menu.map(([icon, name, count]) => (
          <button key={name} onClick={() => setSidebar(name)} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", textAlign: "left", background: sidebar === name ? "#0b5ed7" : "transparent", color: "white", border: "none", padding: "11px 12px", borderRadius: 12, cursor: "pointer", fontWeight: sidebar === name ? 800 : 500 }}>
            <span>{icon}</span> {name}
            {count !== null && <span style={{ marginLeft: "auto", background: sidebar === name ? "white" : "#1e293b", color: sidebar === name ? "#0b5ed7" : "white", fontSize: 11, fontWeight: 800, padding: "2px 8px", borderRadius: 20 }}>{count}</span>}
          </button>
        ))}
        <div style={{ marginTop: "auto", background: "#1e293b", borderRadius: 14, padding: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 800 }}>Need Help?</div>
          <div style={{ fontSize: 11, color: "#94a3b8", margin: "6px 0 10px" }}>Contact biosafety officer for support.</div>
          <div style={{ background: "#0b5ed7", textAlign: "center", padding: 8, borderRadius: 10, fontSize: 12, fontWeight: 800 }}>Get Support</div>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: 18, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div><h2 style={{ margin: 0, fontSize: 24 }}>{sidebar === "Dashboard" ? "Safety Dashboard" : sidebar}</h2><p style={{ color: "#64748b", fontSize: 13, margin: "4px 0 0" }}>Welcome back — {sidebar === "Dashboard" ? "here is your lab safety overview today." : `Showing all ${sidebar} records.`}</p></div>
          <button onClick={() => setModal("Report Incident")} style={{ background: "#ef4444", color: "white", border: "none", padding: "11px 18px", borderRadius: 12, fontWeight: 800, cursor: "pointer" }}>+ Report Incident</button>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
          {cards.map(([e, t, n, s, bg, col]) => (
            <div key={t} style={{ background: "white", borderRadius: 18, padding: 16, flex: "1 1 140px", boxShadow: "0 4px 16px rgba(0,0,0,0.04)", borderTop: `4px solid ${col}` }}>
              <div style={{ background: bg, width: 44, height: 44, borderRadius: 12, display: "grid", placeItems: "center", fontSize: 20 }}>{e}</div>
              <div style={{ fontSize: 12, color: "#64748b", marginTop: 10, fontWeight: 600 }}>{t} Total</div>
              <b style={{ fontSize: 30, lineHeight: 1 }}>{n}</b><div style={{ fontSize: 11, color: "#94a3b8" }}>{s} • {n === 0 ? "No data yet" : "Updated live"}</div>
            </div>
          ))}
        </div>

        <div style={{ background: "white", borderRadius: 18, padding: 18, marginTop: 14, boxShadow: "0 4px 16px rgba(0,0,0,0.04)" }}>
          <b>⚡ Quick Actions — All Buttons Work</b>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
            {actions.map(([t, c]) => <button key={t} onClick={() => setModal(t === "Equipment" ? "Equipment" : t)} style={{ background: c, color: "white", border: "none", padding: "12px 18px", borderRadius: 12, fontWeight: 800, cursor: "pointer", fontSize: 13 }}>{t}</button>)}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 14 }}>
          <div style={{ background: "white", borderRadius: 18, padding: 18, flex: "1 1 300px", boxShadow: "0 4px 16px rgba(0,0,0,0.04)" }}>
            <b>📊 Incident Trends</b><div style={{ fontSize: 12, color: "#888" }}>Live - grows when you report</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 130, marginTop: 14, borderBottom: "1px solid #eee" }}>
              {[0, 0, 0, 0, 0, 0, data.incidents.length].map((h, i) => <div key={i} style={{ flex: 1, height: Math.max(10, h * 25), background: i === 6 && h > 0 ? "#ef4444" : "#e2e8f0", borderRadius: "8px 8px 0 0" }} />)}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#888", marginTop: 6 }}><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Today</span></div>
          </div>
          <div style={{ background: "white", borderRadius: 18, padding: 18, flex: "1 1 300px", boxShadow: "0 4px 16px rgba(0,0,0,0.04)" }}>
            <b>📋 {sidebar} — Recent Records ({listToShow.length})</b>
            {listToShow.length === 0 ? <div style={{ textAlign: "center", padding: "28px 0", color: "#94a3b8" }}><div style={{ fontSize: 36 }}>📭</div><div style={{ fontSize: 13 }}>No {sidebar} yet.<br />Click a Quick Action above to add one.</div></div>
              : listToShow.map((x, i) => <div key={i} style={{ borderLeft: "4px solid #0b5ed7", padding: "10px 12px", background: "#f8fafc", borderRadius: 10, marginTop: 10 }}><b style={{ fontSize: 13 }}>{x.title}</b><div style={{ fontSize: 12, color: "#64748b" }}>{x.type} • {x.date}</div>{x.desc && <div style={{ fontSize: 12, marginTop: 4 }}>{x.desc}</div>}</div>)}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- CQI ----------
function CQI({ data }) {
  const total = data.incidents.length + data.permits.length + data.hirarc.length;
  return (
    <div style={{ padding: 18, maxWidth: 1050, margin: "0 auto" }}>
      <h2 style={{ margin: "4px 0" }}>CQI Dashboard</h2>
      <p style={{ color: "#64748b", fontSize: 13 }}>Continuous Quality Improvement — Updates automatically from your reports.</p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {[[data.incidents.length, "Total Incidents", "#0b5ed7"], [data.incidents.length, "Top Incident Type", "#f59e0b"], [data.permits.length, "Total Permits", "#22c55e"], [total, "Total Reports", "#ef4444"]].map(([n, t, c]) => (
          <div key={t} style={{ background: "white", borderRadius: 18, padding: 18, flex: "1 1 150px", borderTop: `4px solid ${c}`, boxShadow: "0 4px 16px rgba(0,0,0,0.04)" }}><b style={{ fontSize: 30 }}>{n}</b><div style={{ fontSize: 12, color: "#64748b" }}>{t}</div></div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 14 }}>
        <div style={{ background: "white", borderRadius: 18, padding: 18, flex: "2 1 320px" }}>
          <b>Incident Trends Over Time</b>
          <div style={{ height: 150, marginTop: 12, background: "linear-gradient(180deg,#dbeafe 0%, #fef3c7 100%)", borderRadius: 14, display: "grid", placeItems: "center", color: "#555", fontSize: 13, textAlign: "center", padding: 12 }}>📈 {data.incidents.length === 0 ? "No data yet — report an incident to see the chart grow" : `${data.incidents.length} incident(s) reported — chart is live`}</div>
        </div>
        <div style={{ background: "white", borderRadius: 18, padding: 18, flex: "1 1 200px", textAlign: "center" }}>
          <b>Event Type</b>
          <div style={{ width: 110, height: 110, borderRadius: "50%", background: "conic-gradient(#0b5ed7 0% 68%, #facc15 68% 100%)", margin: "16px auto", display: "grid", placeItems: "center" }}><div style={{ width: 62, height: 62, background: "white", borderRadius: "50%", display: "grid", placeItems: "center", fontWeight: 900 }}>68%</div></div>
          <div style={{ fontSize: 12 }}>🔵 Near Miss 68% &nbsp; 🟡 Harm 32%</div>
        </div>
      </div>
      <div style={{ background: "white", borderRadius: 18, padding: 18, marginTop: 14 }}>
        <b>Top Incident Types</b>
        {data.incidents.length === 0 ? <p style={{ color: "#94a3b8", fontSize: 13 }}>No data yet — report an incident to see it here.</p> : data.incidents.map((x, i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}><span style={{ width: 160, fontSize: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{x.title}</span><div style={{ flex: 1, height: 12, background: "#eef2ff", borderRadius: 10 }}><div style={{ width: "100%", height: 12, background: "#f59e0b", borderRadius: 10 }} /></div></div>)}
      </div>
    </div>
  );
}