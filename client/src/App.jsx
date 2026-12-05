import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const API = 'https://labsafe-africa.onrender.com'

function Nav() {
  return (
    <nav style={{display:'flex',gap:16,padding:16,background:'#0f5132',color:'white',flexWrap:'wrap'}}>
      <b>🧪 LabSafe Africa</b>
      <Link style={{color:'white'}} to="/">Home</Link>
      <Link style={{color:'white'}} to="/report">Report Incident</Link>
      <Link style={{color:'white'}} to="/incidents">Incidents</Link>
      <Link style={{color:'white'}} to="/risk">Risk Assessment</Link>
      <Link style={{color:'white'}} to="/capa">CAPA</Link>
      <Link style={{color:'white'}} to="/reports">Reports</Link>
    </nav>
  )
}

function Home() {
  return (
    <div style={{padding:24,maxWidth:800,margin:'0 auto'}}>
      <h1>Laboratory Biosafety & Incident Management</h1>
      <p>Report laboratory accidents and biological spills. Record and monitor biosafety incidents. Conduct risk assessments. Track corrective actions. Monitor compliance.</p>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,marginTop:24}}>
        <Link to="/report" style={card}>🚨 Report Incident</Link>
        <Link to="/incidents" style={card}>📋 View Incidents</Link>
        <Link to="/risk" style={card}>⚠️ Risk Assessment</Link>
        <Link to="/capa" style={card}>✅ CAPA Tracker</Link>
      </div>
    </div>
  )
}
const card = {padding:24,background:'#f0f7f2',borderRadius:12,textDecoration:'none',color:'#0f5132',fontWeight:'bold'}
const input = {padding:12,borderRadius:8,border:'1px solid #ccc'}

function Report() {
  const [form, setForm] = useState({title:'',type:'Biological Spill',lab:'',description:'',severity:'Medium'})
  const [msg, setMsg] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    setMsg('Sending...')
    try {
      const res = await fetch(`${API}/incidents`, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)})
      setMsg(res.ok ? '✅ Incident reported!' : 'Saved - check backend endpoint')
    } catch { setMsg('Backend is waking up (Render free tier) - try again in 30s') }
  }
  return (
    <form onSubmit={submit} style={{padding:24,maxWidth:600,margin:'0 auto',display:'flex',flexDirection:'column',gap:12}}>
      <h2>Report Biosafety Incident</h2>
      <input placeholder="Title e.g. Blood sample spill in Lab 2" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required style={input} />
      <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} style={input}>
        <option>Biological Spill</option><option>Chemical Spill</option><option>Needlestick / Sharps</option><option>Equipment Failure</option><option>Exposure</option><option>Other Accident</option>
      </select>
      <input placeholder="Lab / Location" value={form.lab} onChange={e=>setForm({...form,lab:e.target.value})} style={input} />
      <select value={form.severity} onChange={e=>setForm({...form,severity:e.target.value})} style={input}>
        <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
      </select>
      <textarea placeholder="What happened?" rows={4} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} style={input} />
      <button style={{padding:12,background:'#0f5132',color:'white',border:'none',borderRadius:8}}>Submit Report</button>
      <p>{msg}</p>
    </form>
  )
}

function Incidents() {
  const [items, setItems] = useState([])
  useEffect(()=>{ fetch(`${API}/incidents`).then(r=>r.json()).then(d=>setItems(Array.isArray(d)?d:[])).catch(()=>{}) },[])
  return <div style={{padding:24}}><h2>Incidents</h2>{items.length===0 ? <p>No incidents from API yet - use Report page to add. Backend: {API}</p> : items.map((it,i)=><div key={i} style={{border:'1px solid #ddd',padding:12,marginBottom:8,borderRadius:8}}><b>{it.title}</b> - {it.severity} - {it.type}</div>)}</div>
}
function Risk(){ return <div style={{padding:24}}><h2>Risk Assessment</h2><p>Lab | Hazard | Likelihood (1-5) | Severity (1-5) | Risk Score = Likelihood x Severity | Control Measures</p></div> }
function Capa(){ return <div style={{padding:24}}><h2>CAPA - Corrective & Preventive Actions</h2><p>Track actions: What to fix, Who is responsible, Due date, Status: Open / In Progress / Done</p></div> }
function Reports(){ return <div style={{padding:24}}><h2>Reports & Compliance</h2><p>Total Incidents | Open CAPA | High Risk Labs | Compliance %</p></div> }

export default function App(){
  return <BrowserRouter><Nav/><Routes><Route path="/" element={<Home/>}/><Route path="/report" element={<Report/>}/><Route path="/incidents" element={<Incidents/>}/><Route path="/risk" element={<Risk/>}/><Route path="/capa" element={<Capa/>}/><Route path="/reports" element={<Reports/>}/></Routes></BrowserRouter>
}