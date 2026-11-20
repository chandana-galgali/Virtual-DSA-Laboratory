import { useRef, useState, useEffect, useMemo } from 'react';
import { BST, layoutTree } from '../dsa/bst.js';
import { useStepPlayer, PlayerControls, Pseudocode, Message } from '../components/StepPlayer.jsx';

const SAMPLE = [50, 30, 70, 20, 40, 60, 80, 35, 65];
const GX = 54;
const GY = 74;

export default function BSTSim({ exp }) {
  const ds = useRef(null);
  const [val, setVal] = useState('');
  const p = useStepPlayer();

  const reset = (keys = SAMPLE) => {
    ds.current = new BST(keys);
    p.load([ds.current.snap({ l: -1, m: keys.length ? `Tree built from ${keys.join(', ')}.` : 'Empty tree. Insert a key to begin.' })]);
  };
  useEffect(() => { reset(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const run = (op, arg) => {
    const T = ds.current;
    let frames;
    if (['inorder', 'preorder', 'postorder', 'levelorder'].includes(op)) frames = T.traverse(op);
    else {
      const k = val.trim() === '' ? (op === 'insert' ? Math.floor(Math.random() * 99) + 1 : NaN) : parseInt(val, 10);
      if (!Number.isFinite(k)) return;
      if (op === 'insert') { frames = T.insert(k); setVal(''); }
      if (op === 'search') frames = T.search(k);
      if (op === 'delete') frames = T.remove(k);
    }
    p.load(frames, true);
    return arg;
  };
  const randomTree = () => {
    const set = new Set();
    while (set.size < 9) set.add(5 + Math.floor(Math.random() * 90));
    reset([...set]);
  };

  const f = p.frame;
  const busy = p.playing;
  const pos = useMemo(() => (f ? layoutTree(f.tree) : []), [f]);
  const depth = pos.reduce((d, n) => Math.max(d, n.y), 0);
  const W = Math.max(pos.length * GX + 40, 320);
  const H = (depth + 1) * GY + 30;
  const at = (id) => pos.find((n) => n.id === id);
  const stats = ds.current ? ds.current.stats() : { height: 0, count: 0, min: '-', max: '-' };

  return (
    <div className="sim">
      <div className="sim-toolbar">
        <label className="field">Key
          <input style={{ width: 90 }} value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && !busy && run('insert')} placeholder="random" aria-label="Key" />
        </label>
        <button className="btn sm" onClick={() => run('insert')} disabled={busy}>Insert</button>
        <button className="btn ghost sm" onClick={() => run('search')} disabled={busy}>Search</button>
        <button className="btn ghost sm" onClick={() => run('delete')} disabled={busy}>Delete</button>
        <span style={{ width: 8 }} />
        <button className="btn light sm" onClick={() => run('inorder')} disabled={busy}>Inorder</button>
        <button className="btn light sm" onClick={() => run('preorder')} disabled={busy}>Preorder</button>
        <button className="btn light sm" onClick={() => run('postorder')} disabled={busy}>Postorder</button>
        <button className="btn light sm" onClick={() => run('levelorder')} disabled={busy}>Level order</button>
        <span className="grow" />
        <button className="btn light sm" onClick={randomTree} disabled={busy}>🎲 Random Tree</button>
        <button className="btn light sm" onClick={() => reset([])} disabled={busy}>Clear</button>
      </div>
      <div className="sim-main">
        <div className="sim" style={{ alignContent: 'start' }}>
          <Message frame={f} />
          <div className="stage svgbox">
            {pos.length === 0 ? <p style={{ textAlign: 'center', color: 'var(--muted)', marginTop: 100 }}>root = NULL</p> : (
              <svg viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W * 1.15, margin: '0 auto' }} role="img" aria-label="Binary search tree">
                {pos.filter((n) => n.parent !== null).map((n) => {
                  const pa = at(n.parent);
                  const onPath = f.path.includes(n.id) && f.path.includes(n.parent);
                  return <line key={`e${n.id}`} className={`tedge ${onPath ? 'path' : ''}`} x1={20 + pa.x * GX + GX / 2} y1={30 + pa.y * GY} x2={20 + n.x * GX + GX / 2} y2={30 + n.y * GY} />;
                })}
                {pos.map((n) => {
                  let cls = '';
                  if (f.path.includes(n.id)) cls = 'path';
                  if (f.cur === n.id) cls = 'cur';
                  if (f.found === n.id) cls = 'found';
                  if (f.del === n.id) cls = 'del';
                  return (
                    <g key={n.id} className={`tnode ${cls}`} transform={`translate(${20 + n.x * GX + GX / 2},${30 + n.y * GY})`}>
                      <circle r="20" />
                      <text>{n.key}</text>
                    </g>
                  );
                })}
              </svg>
            )}
          </div>
          <PlayerControls p={p} />
          <div className="panel">
            <h6>Traversal output</h6>
            <div className="chips">{f && f.out.length ? f.out.map((k, j) => <span key={j}>{k}</span>) : <em>Run a traversal to see the order here.</em>}</div>
          </div>
        </div>
        <div className="side-panels">
          <Pseudocode lines={exp.pseudo} active={f ? f.l : -1} />
          <div className="panel">
            <h6>Tree info</h6>
            <div className="counters">
              <span>Nodes: <b>{stats.count}</b></span>
              <span>Height: <b>{stats.height}</b></span>
              <span>Min: <b>{stats.min}</b></span>
              <span>Max: <b>{stats.max}</b></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
