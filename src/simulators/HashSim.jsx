import { useRef, useState, useEffect } from 'react';
import { HashTable, DELETED } from '../dsa/hashing.js';
import { useStepPlayer, PlayerControls, Pseudocode, Message } from '../components/StepPlayer.jsx';

const MODES = { linear: 'Linear probing', quadratic: 'Quadratic probing', chaining: 'Separate chaining' };

export default function HashSim({ exp }) {
  const [m, setM] = useState(10);
  const [mode, setMode] = useState('linear');
  const ds = useRef(null);
  const [val, setVal] = useState('');
  const p = useStepPlayer();

  const reset = (size = m, md = mode) => {
    ds.current = new HashTable(size, md);
    p.load([ds.current.snap({ l: -1, m: `Empty table of size ${size} using ${MODES[md].toLowerCase()}. Try inserting 23, 43, 13, 27.` })]);
  };
  useEffect(() => { reset(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const run = (op) => {
    const k = val.trim() === '' ? Math.floor(Math.random() * 99) + 1 : parseInt(val, 10);
    if (!Number.isFinite(k) || k < 0) return;
    let frames;
    if (op === 'ins') { frames = ds.current.insert(k); setVal(''); }
    if (op === 'find') frames = ds.current.search(k).f;
    if (op === 'del') frames = ds.current.remove(k);
    p.load(frames, true);
  };
  const fill = () => {
    reset();
    const keys = [23, 43, 13, 27, 38, 48];
    let all = [];
    keys.forEach((k) => { all = all.concat(ds.current.insert(k)); });
    p.load(all, true);
  };

  const f = p.frame;
  const busy = p.playing;
  const n = ds.current ? ds.current.count() : 0;
  return (
    <div className="sim">
      <div className="sim-toolbar">
        <label className="field">Key
          <input style={{ width: 100 }} value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && !busy && run('ins')} placeholder="random" aria-label="Key" />
        </label>
        <button className="btn" onClick={() => run('ins')} disabled={busy}>Insert</button>
        <button className="btn ghost" onClick={() => run('find')} disabled={busy}>Search</button>
        <button className="btn ghost" onClick={() => run('del')} disabled={busy}>Delete</button>
        <button className="btn ghost" onClick={fill} disabled={busy}>Insert sample keys</button>
        <span className="grow" />
        <label className="field">Method
          <select value={mode} onChange={(e) => { setMode(e.target.value); reset(m, e.target.value); }}>
            {Object.entries(MODES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
        <label className="field">Size m
          <select value={m} onChange={(e) => { setM(+e.target.value); reset(+e.target.value, mode); }}>
            {[7, 10, 11, 13].map((x) => <option key={x}>{x}</option>)}
          </select>
        </label>
      </div>
      <div className="sim-main">
        <div className="sim" style={{ alignContent: 'start' }}>
          <Message frame={f} />
          <div className="stage">
            {f && (
              <div className="htable">
                {f.table.map((cell, idx) => {
                  const cls = f.probe === idx ? (f.ok ? 'ok' : 'probe') : '';
                  return (
                    <div className="hrow" key={idx}>
                      <span className="hi">[{idx}]</span>
                      <div className={`hcell ${cls}`}>
                        {f.mode === 'chaining'
                          ? (cell.length
                            ? cell.map((k, j) => (
                              <span key={j} style={{ display: 'contents' }}>
                                {j > 0 && <span className="chain-arrow">→</span>}
                                <span className={`key ${k === f.hlKey && f.probe === idx ? 'hl' : ''}`}>{k}</span>
                              </span>
                            ))
                            : <span style={{ color: '#b3b8c1', fontWeight: 400 }}>NULL</span>)
                          : cell === null
                            ? <span style={{ color: '#b3b8c1', fontWeight: 400 }}>empty</span>
                            : cell === DELETED
                              ? <span className="del">DELETED</span>
                              : <span className={`key ${cell === f.hlKey && f.probe === idx ? 'hl' : ''}`}>{cell}</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          <PlayerControls p={p} />
        </div>
        <div className="side-panels">
          <Pseudocode lines={exp.pseudo} active={f ? f.l : -1} />
          <div className="panel">
            <h6>Table info</h6>
            <div className="counters">
              <span>h(k) = <b>k mod {m}</b></span>
              <span>Keys n = <b>{n}</b></span>
              <span>Load factor α = <b>{(n / m).toFixed(2)}</b></span>
            </div>
            <p style={{ margin: '8px 0 0', color: 'var(--muted)', fontSize: 12.5 }}>
              {mode === 'linear' && 'Probe: (h(k) + i) mod m'}
              {mode === 'quadratic' && 'Probe: (h(k) + i²) mod m'}
              {mode === 'chaining' && 'Each slot holds a linked list (chain).'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
