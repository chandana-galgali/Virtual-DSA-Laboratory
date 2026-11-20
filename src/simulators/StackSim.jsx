import { useRef, useState, useEffect } from 'react';
import { Stack } from '../dsa/structures.js';
import { useStepPlayer, PlayerControls, Pseudocode, Message } from '../components/StepPlayer.jsx';

export default function StackSim({ exp }) {
  const [cap, setCap] = useState(6);
  const ds = useRef(null);
  const [val, setVal] = useState('');
  const [log, setLog] = useState([]);
  const p = useStepPlayer();

  const reset = (c = cap) => {
    ds.current = new Stack(c);
    [15, 42].forEach((x) => ds.current.push(x));
    p.load([ds.current.snap({ l: -1, m: `Stack of size ${c} created with 15 and 42 already pushed. Try PUSH, POP and PEEK.` })]);
    setLog([]);
  };
  useEffect(() => { reset(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const run = (op) => {
    let frames;
    if (op === 'push') {
      const x = val.trim() === '' ? Math.floor(Math.random() * 90) + 10 : parseInt(val, 10);
      if (!Number.isFinite(x)) return;
      frames = ds.current.push(x);
      setVal('');
    } else if (op === 'pop') frames = ds.current.pop();
    else frames = ds.current.peek();
    p.load(frames, true);
    setLog((l) => [frames[frames.length - 1].m, ...l].slice(0, 8));
  };

  const f = p.frame;
  const busy = p.playing;
  return (
    <div className="sim">
      <div className="sim-toolbar">
        <label className="field">Value
          <input style={{ width: 110 }} value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && !busy && run('push')} placeholder="random" aria-label="Value to push" />
        </label>
        <button className="btn" onClick={() => run('push')} disabled={busy}>PUSH</button>
        <button className="btn ghost" onClick={() => run('pop')} disabled={busy}>POP</button>
        <button className="btn ghost" onClick={() => run('peek')} disabled={busy}>PEEK</button>
        <span className="grow" />
        <label className="field">Size (MAX)
          <select value={cap} onChange={(e) => { setCap(+e.target.value); reset(+e.target.value); }}>
            {[3, 4, 5, 6, 7, 8].map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
        <button className="btn light" onClick={() => reset()}>Reset</button>
      </div>
      <div className="sim-main">
        <div className="sim" style={{ alignContent: 'start' }}>
          <Message frame={f} />
          <div className="stage">
            {f && (
              <div className="stack-wrap">
                <div className="stack-box" aria-label={`Stack: ${f.items.join(', ') || 'empty'}`}>
                  {Array.from({ length: f.cap }, (_, k) => {
                    const has = k < f.items.length;
                    const cls = has ? `full ${f.hl === k ? (f.out ? 'out' : 'hl') : ''}` : '';
                    return (
                      <div key={k} className={`slot ${cls}`}>
                        <span className="idx">[{k}]</span>
                        {has ? f.items[k] : 'empty'}
                        {k === f.top && <span className="tag">← top = {f.top}</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            {f && f.top === -1 && <p style={{ textAlign: 'center', color: 'var(--muted)' }}>top = −1 (stack is empty)</p>}
          </div>
          <PlayerControls p={p} />
        </div>
        <div className="side-panels">
          <Pseudocode lines={exp.pseudo} active={f ? f.l : -1} />
          <div className="panel">
            <h6>Status</h6>
            <div className="counters">
              <span>top = <b>{f ? f.top : -1}</b></span>
              <span>size = <b>{f ? f.items.length : 0}/{cap}</b></span>
              <span>isEmpty: <b>{f && f.items.length === 0 ? 'true' : 'false'}</b></span>
              <span>isFull: <b>{f && f.items.length === f.cap ? 'true' : 'false'}</b></span>
            </div>
          </div>
          <div className="panel">
            <h6>Operation log</h6>
            {log.length ? <ol style={{ margin: 0, paddingLeft: 18 }}>{log.map((x, k) => <li key={k}>{x}</li>)}</ol> : <em style={{ color: 'var(--muted)' }}>No operations yet.</em>}
          </div>
        </div>
      </div>
    </div>
  );
}
