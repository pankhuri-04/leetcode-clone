import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
export default function ProblemList({ problems }){
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const filtered = problems.filter(p=>{
    if(filter!=='All' && p.difficulty!==filter) return false;
    if(query.trim()==='') return true;
    return p.title.toLowerCase().includes(query.toLowerCase());
  });
  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:16}}>
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          <input className="search" placeholder="Search" value={query} onChange={e=>setQuery(e.target.value)} />
          <select className="search" value={filter} onChange={e=>setFilter(e.target.value)}>
            <option>All</option><option>Easy</option><option>Medium</option><option>Hard</option>
          </select>
        </div>
        <div style={{color:'var(--muted)'}}><strong>{filtered.length}</strong> problems</div>
      </div>
      <div className="grid">
        {filtered.map(p=>(
          <div key={p.id} className="card">
            <div style={{display:'flex',justifyContent:'space-between'}}>
              <div><div className={`badge ${p.difficulty.toLowerCase()}`}>{p.difficulty}</div><div style={{fontWeight:700,marginTop:8}}>{p.title}</div></div>
              <div style={{textAlign:'right'}}><div style={{fontSize:12,color:'#94a3b8'}}>ID: {p.id}</div></div>
            </div>
            <div style={{marginTop:12}}>{p.description.split('\n')[0].slice(0,120)}...</div>
            <div style={{display:'flex',justifyContent:'flex-end',marginTop:12}}>
              <button className="btn primary" onClick={()=>navigate(`/problem/${p.id}`)}>View</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
