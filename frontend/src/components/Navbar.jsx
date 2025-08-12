import React from 'react';
import { useNavigate } from 'react-router-dom';
export default function Navbar(){ const navigate = useNavigate(); return (
  <div className="nav">
    <div style={{display:'flex',gap:12,alignItems:'center'}}>
      <div className="brand" style={{fontSize:18}}>CodeChallenge Hub</div>
      <div style={{color:'var(--muted)',fontSize:13}}>Fullstack Demo</div>
    </div>
    <div style={{display:'flex',gap:8,alignItems:'center'}}>
      <button className="btn" onClick={()=>navigate('/')}>Problems</button>
    </div>
  </div>
); }
