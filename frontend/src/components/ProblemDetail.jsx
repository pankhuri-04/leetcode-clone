import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
export default function ProblemDetail({ problems }){
  const { id } = useParams();
  const pid = Number(id);
  const problem = problems.find(p=>p.id===pid) || null;
  const [code, setCode] = useState(problem ? problem.template : '');
  const [log, setLog] = useState(null);
  const [running, setRunning] = useState(false);
  if(!problem) return <div className="card">Problem not found</div>;
  const run = async ()=>{
    setRunning(true);
    setLog(null);
    try{
      const r = await axios.post('/api/run', { problemId: problem.id, code });
      setLog(r.data);
    }catch(e){
      setLog({ok:false,error:'Server error'});
    }finally{ setRunning(false); }
  };
  return (
    <div style={{display:'flex',gap:20,flexDirection:window.innerWidth>900?'row':'column'}}>
      <div className="card" style={{flex:1}}>
        <div style={{fontSize:20,fontWeight:700}}>{problem.title}</div>
        <div style={{marginTop:12,whiteSpace:'pre-wrap'}}>{problem.description}</div>
        <div style={{marginTop:12}}><strong>Examples</strong>{problem.examples.map((ex,i)=>(<div key={i} className="card" style={{marginTop:8}}><div><strong>Input:</strong> {ex.input}</div><div><strong>Output:</strong> {ex.output}</div></div>))}</div>
      </div>
      <div className="card" style={{flex:1}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><div style={{fontWeight:700}}>Code Editor</div><div>{running? 'Running...' : ''}</div></div>
        <textarea className="code" value={code} onChange={e=>setCode(e.target.value)} spellCheck="false" />
        <div className="controls"><button className="btn" onClick={()=>setCode(problem.template)}>Reset</button><button className="btn primary" onClick={run}>Run</button></div>
        <div style={{marginTop:12}}>{log ? (<div className="card">{log.ok? <div style={{color:'var(--easy)'}}>All tests passed ✓</div> : <div style={{color:'var(--hard)'}}>Some tests failed ✕</div>}<div style={{marginTop:8}}>{log.message}</div></div>) : <div style={{color:'var(--muted)'}}>No runs yet</div>}</div>
      </div>
    </div>
  );
}
