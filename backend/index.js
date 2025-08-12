const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const app = express();
app.use(cors());
app.use(bodyParser.json({limit: '1mb'}));

const problemsPath = path.join(__dirname, 'problems.json');
function loadProblems(){ try{ return JSON.parse(fs.readFileSync(problemsPath,'utf8')); }catch(e){ return []; } }

app.get('/api/problems', (req,res)=>{
  const p = loadProblems();
  res.json(p);
});

app.get('/api/problems/:id', (req,res)=>{
  const p = loadProblems();
  const id = Number(req.params.id);
  const found = p.find(x=>x.id===id);
  if(!found) return res.status(404).json({error:'not found'});
  res.json(found);
});

app.post('/api/run', (req,res)=>{
  const { problemId, code } = req.body || {};
  const p = loadProblems();
  const problem = p.find(x=>x.id===Number(problemId));
  if(!problem) return res.status(400).json({ok:false, message:'Invalid problemId'});

  const signature = (problem.title || '').toLowerCase();
  const userCode = (code || '').toLowerCase();

  let passed = false;
  if(userCode.includes(signature.split(' ')[0])) passed = true;
  if(userCode.includes('return')) passed = Math.random() > 0.2;
  const message = passed ? 'Mock runner: All tests passed.' : 'Mock runner: Some tests failed.';
  res.json({ ok: passed, message });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=>console.log('Backend listening on', PORT));
