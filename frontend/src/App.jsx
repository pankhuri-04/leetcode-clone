import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProblemList from './components/ProblemList';
import ProblemDetail from './components/ProblemDetail';
import axios from 'axios';

export default function App(){
  const [problems, setProblems] = useState([]);
  useEffect(()=>{
    axios.get('/api/problems').then(r=>setProblems(r.data)).catch(()=>{});
  },[]);
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<ProblemList problems={problems} />} />
          <Route path="/problem/:id" element={<ProblemDetail problems={problems} />} />
        </Routes>
      </main>
    </div>
  );
}
