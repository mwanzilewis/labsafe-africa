import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'

const API = 'https://labsafe-africa.onrender.com'

function Layout({ children }) {
  const location = useLocation()
  const isActive = (path) => location.pathname === path
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
  const [showMenu, setShowMenu] = useState(window.innerWidth >= 768)

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      setShowMenu(!mobile)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const menu = [
    ["🏠", "Home", "/"],
    ["🚨", "Report Incident", "/report"],
    ["📋", "Incidents", "/incidents"],
    ["⚠️", "Risk Assessment", "/risk"],
    ["✅", "CAPA", "/capa"],
    ["📊", "Reports", "/reports"],
  ]

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Inter, system-ui, Arial', background: '#eef2f7' }}>
      {/* SIDEBAR - hidden on phone until ☰ is tapped */}
      {showMenu && (
        <div style={{ width: isMobile ? 260 : 250, background: '#0f172a', color: 'white', padding: '20px 14px', display: 'flex', flexDirection: 'column', gap: 4, flexShrink: 0, position: isMobile ? 'fixed' : 'relative', left: 0, top: 0, bottom: 0, zIndex: 100, overflowY: 'auto' }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '4px 10px 18px' }}>
            <div style={{ width: 44, height: 44, background: '#0f5132', borderRadius: 12, display: 'grid', placeItems: 'center', fontSize: 22 }}>🧪</div>
            <div><b style={{ fontSize: 18 }}>LabSafe</b><div style={{ fontSize: 11, color: '#94a3b8' }}>Africa • Safety Suite</div></div>
            {isMobile && <button onClick={() => setShowMenu(false)} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'white', fontSize: 22, cursor: 'pointer' }}>✕</button>}
          </div>

          <div style={{ fontSize: 10, letterSpacing: 1, color: '#64748b', padding: '8px 10px', fontWeight: 800 }}>MAIN MENU</div>
          {menu.map(([icon, name, path]) => (
            <Link key={path} to={path} onClick={() => isMobile && setShowMenu(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'white', background: isActive(path) ? '#0f5132' : 'transparent', padding: '12px', borderRadius: 12, fontWeight: isActive(path) ? 800 : 500, fontSize: 14 }}>
              <span>{icon}</span> {name}
            </Link>
          ))}

          <div style={{ marginTop: 'auto', background: '#1e293b', borderRadius: 14, padding: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 800 }}>Need Help?</div>
            <div style={{ fontSize: 11, color: '#94a3b8', margin: '6px 0 10px' }}>Contact biosafety officer for support.</div>
            <div style={{ background: '#0f5132', textAlign: 'center', padding: 9, borderRadius: 10, fontSize: 12, fontWeight: 800 }}>Get Support</div>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ background: 'white', padding: '14px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', position: 'sticky', top: 0, zIndex: 10 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {isMobile && <button onClick={() => setShowMenu(true)} style={{ fontSize: 22, background: 'none', border: 'none', cursor: 'pointer' }}>☰</button>}
            <b style={{ color: '#0f5132' }}>🧪 LabSafe Africa</b>
          </div>
          <Link to="/report" style={{ background: '#ef4444', color: 'white', padding: '9px 16px', borderRadius: 10, textDecoration: 'none', fontWeight: 800, fontSize: 13 }}>+ Report Incident</Link>
        </div>
        <div style={{ padding: 10 }}>
          {children}
        </div>
      </div>
    </div>
  )
}

function Home() {
  const [count, setCount] = useState(0)
  useEffect(() => { fetch(`${API}/incidents`).then(r => r.json()).then(d => setCount(Array.isArray(d) ? d.length : 0)).catch(() => { }) }, [])
  return (
    <div style={{ padding: 14, maxWidth: 900, margin: '0 auto' }}>
      <h1 style={{ fontSize: 28, margin: '6px 0' }}>Laboratory Biosafety & Incident Management</h1>
      <p style={{ color: '#555' }}>Report laboratory accidents and biological spills. Record and monitor biosafety incidents. Conduct risk assessments. Track corrective actions. Monitor compliance.</p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', margin: '18px 0' }}>
        <div style={{ background: 'white', padding: 16, borderRadius: 16, flex: '1 1 160px', borderTop: '4px solid #ef4444' }}><div style={{ fontSize: 12, color: '#888' }}>Total Incidents</div><b style={{ fontSize: 28 }}>{count}</b></div>
        <div style={{ background: 'white', padding: 16, borderRadius: 16, flex: '1 1 160px', borderTop: '4px solid #0f5132' }}><div style={{ fontSize: 12, color: '#888' }}>System Status</div><b style={{ fontSize: 18, color: '#0f5132' }}>● Live</b></div>
        <div style={{ background: 'white', padding: 16, borderRadius: 16, flex: '1 1 160px', borderTop: '4px solid #f59e0b' }}><div style={{ fontSize: 12, color: '#888' }}>Backend</div><b style={{ fontSize: 13 }}>Connected</b></div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 10 }}>
        <Link to="/report" style={card}>🚨 Report Incident</Link>
        <Link to="/incidents" style={card}>📋 View Incidents</Link>
        <Link to="/risk" style={card}>⚠️ Risk Assessment</Link>
        <Link to="/capa" style={card}>✅ CAPA Tracker</Link>
      </div>
    </div>
  )
}
const card = { padding: 24, background: '#fff', borderRadius: 16, textDecoration: 'none', color: '#0f5132', fontWeight: 'bold', boxShadow: '0 4px 14px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }
const input = { padding: 12, borderRadius: 10, border: '1px solid #ccc', width: '100%', boxSizing: 'border-box' }

function Report() {
  const [form, setForm] = useState({ title: '', type: 'Biological Spill', lab: '', description: '', severity: 'Medium' })
  const [msg, setMsg] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    setMsg('Sending...')
    try {
      const res = await fetch(`${API}/incidents`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      setMsg(res.ok ? '✅ Incident reported!' : 'Saved - check backend endpoint')
    } catch { setMsg('Backend is waking up (Render free tier) - try again in 30s') }
  }
  return (
    <form onSubmit={submit} style={{ padding: 14, maxWidth: 600, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 12, background: 'white', borderRadius: 16, boxShadow: '0 4px 14px rgba(0,0,0,0.05)' }}>
      <h2 style={{ margin: '4px 0' }}>Report Biosafety Incident</h2>
      <input placeholder="Title e.g. Blood sample spill in Lab 2" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required style={input} />
      <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} style={input}>
        <option>Biological Spill</option><option>Chemical Spill</option><option>Needlestick / Sharps</option><option>Equipment Failure</option><option>Exposure</option><option>Other Accident</option>
      </select>
      <input placeholder="Lab / Location" value={form.lab} onChange={e => setForm({ ...form, lab: e.target.value })} style={input} />
      <select value={form.severity} onChange={e => setForm({ ...form, severity: e.target.value })} style={input}>
        <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
      </select>
      <textarea placeholder="What happened?" rows={4} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={input} />
      <button style={{ padding: 13, background: '#0f5132', color: 'white', border: 'none', borderRadius: 10, fontWeight: 800, cursor: 'pointer' }}>Submit Report</button>
      <p>{msg}</p>
    </form>
  )
}

function Incidents() {
  const [items, setItems] = useState([])
  useEffect(() => { fetch(`${API}/incidents`).then(r => r.json()).then(d => setItems(Array.isArray(d) ? d : [])).catch(() => { }) }, [])
  return <div style={{ padding: 14 }}><h2>Incidents ({items.length})</h2>{items.length === 0 ? <div style={{ background: 'white', padding: 24, borderRadius: 16, textAlign: 'center', color: '#888' }}><div style={{ fontSize: 36 }}>📭</div><p>No incidents yet - use Report page to add. Backend: {API}</p></div> : items.map((it, i) => <div key={i} style={{ border: '1px solid #ddd', padding: 12, marginBottom: 8, borderRadius: 12, background: 'white' }}><b>{it.title}</b> - {it.severity} - {it.type}</div>)}</div>
}
function Risk() { return <div style={{ padding: 14, background: 'white', borderRadius: 16, margin: 14 }}><h2>Risk Assessment</h2><p>Lab | Hazard | Likelihood (1-5) | Severity (1-5) | Risk Score = Likelihood x Severity | Control Measures</p></div> }
function Capa() { return <div style={{ padding: 14, background: 'white', borderRadius: 16, margin: 14 }}><h2>CAPA - Corrective & Preventive Actions</h2><p>Track actions: What to fix, Who is responsible, Due date, Status: Open / In Progress / Done</p></div> }
function Reports() { return <div style={{ padding: 14, background: 'white', borderRadius: 16, margin: 14 }}><h2>Reports & Compliance</h2><p>Total Incidents | Open CAPA | High Risk Labs | Compliance %</p></div> }

export default function App() {
  return <BrowserRouter><Layout><Routes><Route path="/" element={<Home />} /><Route path="/report" element={<Report />} /><Route path="/incidents" element={<Incidents />} /><Route path="/risk" element={<Risk />} /><Route path="/capa" element={<Capa />} /><Route path="/reports" element={<Reports />} /></Routes></Layout></BrowserRouter>
}