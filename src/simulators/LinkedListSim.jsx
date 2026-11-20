import { useRef, useState, useEffect, Fragment } from 'react';
import { LinkedList } from '../dsa/structures.js';
import { useStepPlayer, PlayerControls, Pseudocode, Message } from '../components/StepPlayer.jsx';

export default function LinkedListSim({ exp }) {
  const ds = useRef(null);
  const [val, setVal] = useState('');
  const [pos, setPos] = useState('1');
  const p = useStepPlayer();

  const reset = (values = [12, 25, 37, 48]) => {
    ds.current = new LinkedList(values);
    p.load([ds.current.snap({ l: -1, m: values.length ? 'Sample list loaded. Choose an operation.' : 'List cleared. head = NULL.' })]);
  };
  useEffect(() => { reset(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const num = () => {
    const x = val.trim() === '' ? Math.floor(Math.random() * 90) + 10 : parseInt(val, 10);
    return Number.isFinite(x) ? x : null;
  };
  const run = (op) => {
    const L = ds.current;
    let frames;
    if (op === 'reverse') frames = L.nodes.length ? L.reverse() : [L.snap({ l: 18, err: true, m: 'List is empty.' })];
    else {
      const x = num();
      if (x === null) return;
      if (op === 'head') frames = L.insertHead(x);
      if (op === 'tail') frames = L.insertTail(x);
      if (op === 'pos') frames = L.insertAt(parseInt(pos, 10) || 0, x);
      if (op === 'del') frames = L.deleteValue(x);
      if (op === 'search') frames = L.search(x);
      if (op !== 'del' && op !== 'search') setVal('');
    }
    p.load(frames, true);
  };

  const f = p.frame;
  const busy = p.playing;
  const rev = f && f.rev !== undefined ? f.rev : null;

  const arrow = (k, n) => {
    if (rev === null) return <span className="arrow">→</span>;
    if (k + 1 < rev) return <span className="arrow back">←</span>;
    if (k === rev - 1 && k + 1 < n) return <span className="arrow cut">✕</span>;
    return <span className="arrow">→</span>;
  };

  return (
    <div className="sim">
      <div className="sim-toolbar">
        <label className="field">Value
          <input style={{ width: 100 }} value={val} onChange={(e) => setVal(e.target.value)} placeholder="random" aria-label="Node value" />
        </label>
        <button className="btn sm" onClick={() => run('head')} disabled={busy}>Insert Head</button>
        <button className="btn sm" onClick={() => run('tail')} disabled={busy}>Insert Tail</button>
        <label className="field">Position
          <input style={{ width: 70 }} value={pos} onChange={(e) => setPos(e.target.value)} aria-label="Position" />
        </label>
        <button className="btn sm" onClick={() => run('pos')} disabled={busy}>Insert at Pos</button>
        <button className="btn ghost sm" onClick={() => run('del')} disabled={busy}>Delete</button>
        <button className="btn ghost sm" onClick={() => run('search')} disabled={busy}>Search</button>
        <button className="btn ghost sm" onClick={() => run('reverse')} disabled={busy}>Reverse</button>
        <button className="btn light sm" onClick={() => reset([])} disabled={busy}>Clear</button>
        <button className="btn light sm" onClick={() => reset()} disabled={busy}>Sample</button>
      </div>
      <div className="sim-main">
        <div className="sim" style={{ alignContent: 'start' }}>
          <Message frame={f} />
          <div className="stage">
            {f && (
              <>
                <div className="ll">
                  {rev !== null && rev > 0 && <><span className="null">NULL</span><span className="arrow back">←</span></>}
                  {f.nodes.length === 0 && <span className="null">head → NULL</span>}
                  {f.nodes.map((n, k) => {
                    const cls = [
                      f.cur === k && 'cur',
                      f.found === k && 'found',
                      f.hl && f.hl.includes(k) && 'hl',
                      f.del === k && 'del',
                    ].filter(Boolean).join(' ');
                    const labels = [];
                    if (k === 0) labels.push(['head', '']);
                    if (f.ptr) {
                      if (f.ptr.prev === k) labels.push(['prev', 'p']);
                      if (f.ptr.curr === k) labels.push(['curr', 'c']);
                      if (f.ptr.next === k) labels.push(['next', 'x']);
                    } else if (f.cur === k) labels.push(['temp', 'c']);
                    const nextAddr = rev !== null && k < rev ? (k > 0 ? f.nodes[k - 1].addr : 'NULL') : (f.nodes[k + 1] ? f.nodes[k + 1].addr : 'NULL');
                    return (
                      <Fragment key={n.id}>
                        <div className={`lnode ${cls}`}>
                          {labels.length > 0 && <div className="lbl">{labels.map(([t, c]) => <span key={t} className={c}>{t}</span>)}</div>}
                          <span className="d">{n.val}</span>
                          <span className="n">{nextAddr}</span>
                          <span className="addr">{n.addr}</span>
                        </div>
                        {k < f.nodes.length - 1 ? arrow(k, f.nodes.length) : (rev !== null && rev >= f.nodes.length ? null : <><span className="arrow">→</span><span className="null">NULL</span></>)}
                      </Fragment>
                    );
                  })}
                </div>
                {f.ghost && (
                  <div className="ghost-area">
                    New node:
                    <div className="lnode ghost"><span className="d">{f.ghost.val}</span><span className="n">{f.ghostLink ? 'linked' : 'NULL'}</span><span className="addr">{f.ghost.addr}</span></div>
                  </div>
                )}
              </>
            )}
          </div>
          <PlayerControls p={p} />
          <div className="legend">
            <span><i style={{ background: 'var(--compare)' }} />Current (temp / curr)</span>
            <span><i style={{ background: 'var(--sorted)' }} />Found / inserted</span>
            <span><i style={{ background: 'var(--swap)' }} />Being deleted / link cut</span>
            <span><i style={{ background: 'var(--pivot)' }} />New node</span>
          </div>
        </div>
        <div className="side-panels">
          <Pseudocode lines={exp.pseudo} active={f ? f.l : -1} />
          <div className="panel">
            <h6>Status</h6>
            <div className="counters">
              <span>Length = <b>{f ? f.nodes.length : 0}</b></span>
              <span>head = <b>{f && f.nodes.length ? f.nodes[0].addr : 'NULL'}</b></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
