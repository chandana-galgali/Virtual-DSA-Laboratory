import { useMemo, useState } from 'react';
import { EXPERIMENTS, CATEGORIES } from '../data/experiments.js';
import { loadProgress } from '../progress.js';

export default function Experiments({ query }) {
  const [cat, setCat] = useState(query.cat || 'All');
  const [q, setQ] = useState('');
  const progress = useMemo(loadProgress, []);
  const list = EXPERIMENTS.filter((e) => (cat === 'All' || e.cat === cat) && (e.title + e.cat + e.aim).toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="crumbs"><a href="#/">Home</a> / Experiments</div>
          <h1>List of Experiments</h1>
          <p>{EXPERIMENTS.length} experiments covering searching, sorting, linear and non-linear data structures.</p>
        </div>
      </div>
      <div className="container">
        <div className="filters">
          <input placeholder="Search experiments…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search experiments" />
          {['All', ...CATEGORIES.map((c) => c.name)].map((c) => (
            <button key={c} className={`pill ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <div className="exp-grid">
          {list.map((e) => {
            const pr = progress[e.id];
            return (
              <a key={e.id} className="card exp-card" href={`#/experiments/${e.id}`}>
                <span className="num">EXPERIMENT {String(e.no).padStart(2, '0')}</span>
                <h3>{e.title}</h3>
                <p>{e.aim}</p>
                <div className="meta">
                  <span className="chip">{e.cat}</span>
                  <span className="chip gray">{e.level}</span>
                  {pr && <span className="chip green">Quiz {pr.score}/{pr.total}</span>}
                </div>
              </a>
            );
          })}
        </div>
        {!list.length && <p style={{ textAlign: 'center', color: 'var(--muted)', marginTop: 40 }}>No experiments match your search.</p>}
      </div>
    </>
  );
}
