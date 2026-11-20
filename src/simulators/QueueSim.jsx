import { useRef, useState, useEffect } from 'react';
import { CircularQueue } from '../dsa/structures.js';
import { useStepPlayer, PlayerControls, Pseudocode, Message } from '../components/StepPlayer.jsx';

export default function QueueSim({ exp }) {
  const [size, setSize] = useState(6);
  const ds = useRef(null);
  const [val, setVal] = useState('');
  const [log, setLog] = useState([]);
  const p = useStepPlayer();

  const reset = (n = size) => {
    ds.current = new CircularQueue(n);
    [11, 22, 33].forEach((x) => ds.current.enqueue(x));
    p.load([ds.current.snap({ l: -1, m: `Circular queue of size ${n} with 11, 22, 33. Fill it, dequeue a few, then enqueue again to see wrap-around.` })]);
    setLog([]);
  };
  useEffect(() => { reset(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const run = (op) => {
    let frames;
    if (op === 'enq') {
      const x = val.trim() === '' ? Math.floor(Math.random() * 90) + 10 : parseInt(val, 10);
      if (!Number.isFinite(x)) return;
      frames = ds.current.enqueue(x);
      setVal('');
    } else frames = ds.current.dequeue();
    p.load(frames, true);
    setLog((l) => [frames[frames.length - 1].m, ...l].slice(0, 8));
  };

  const f = p.frame;
  const busy = p.playing;
  const count = f ? (f.front === -1 ? 0 : ((f.rear - f.front + f.size) % f.size) + 1) : 0;
  return (
    <div className="sim">
      <div className="sim-toolbar">
        <label className="field">Value
          <input style={{ width: 110 }} value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && !busy && run('enq')} placeholder="random" aria-label="Value to enqueue" />
        </label>
        <button className="btn" onClick={() => run('enq')} disabled={busy}>ENQUEUE</button>
        <button className="btn ghost" onClick={() => run('deq')} disabled={busy}>DEQUEUE</button>
        <span className="grow" />
        <label className="field">Size N
          <select value={size} onChange={(e) => { setSize(+e.target.value); reset(+e.target.value); }}>
            {[4, 5, 6, 7, 8].map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
        <button className="btn light" onClick={() => reset()}>Reset</button>
      </div>
      <div className="sim-main">
        <div className="sim" style={{ alignContent: 'start' }}>
          <Message frame={f} />
          <div className="stage">
            {f && (
              <>
                <div className="queue-row">
                  {f.q.map((v, k) => {
                    const cls = v !== null ? `full ${f.hl === k ? (f.out ? 'out' : 'hl') : ''}` : (f.hl === k && f.out ? 'out' : '');
                    return (
                      <div key={k} className={`qcell ${cls}`}>
                        {(k === f.front || k === f.rear) && (
                          <div className="fr">
                            {k === f.front && <span>F</span>}
                            {k === f.rear && <span className="r">R</span>}
                          </div>
                        )}
                        {v !== null ? v : ''}
                        <span className="qi">{k}</span>
                      </div>
                    );
                  })}
                </div>
                <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 13, margin: 0 }}>
                  ↻ Index {f.size - 1} wraps around to index 0 &nbsp;·&nbsp; F = front, R = rear
                </p>
              </>
            )}
          </div>
          <PlayerControls p={p} />
        </div>
        <div className="side-panels">
          <Pseudocode lines={exp.pseudo} active={f ? f.l : -1} />
          <div className="panel">
            <h6>Status</h6>
            <div className="counters">
              <span>front = <b>{f ? f.front : -1}</b></span>
              <span>rear = <b>{f ? f.rear : -1}</b></span>
              <span>count = <b>{count}/{size}</b></span>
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
