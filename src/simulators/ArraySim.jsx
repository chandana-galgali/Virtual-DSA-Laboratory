import { useEffect, useMemo, useState } from 'react';
import { SORTERS } from '../dsa/sorting.js';
import { linearSearch, binarySearch } from '../dsa/searching.js';
import { useStepPlayer, PlayerControls, Pseudocode, Message } from '../components/StepPlayer.jsx';

const randArr = (n) => Array.from({ length: n }, () => 5 + Math.floor(Math.random() * 95));
const parse = (s) => s.split(/[\s,]+/).filter(Boolean).map(Number).filter((x) => Number.isFinite(x)).map((x) => Math.round(x));

/* Simulator for all sorting and searching experiments (bar chart view). */
export default function ArraySim({ exp }) {
  const algo = exp.sim.algo;
  const isSearch = algo === 'linear' || algo === 'binary';
  const [text, setText] = useState(() => randArr(10).join(', '));
  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  const p = useStepPlayer();

  const build = (arrText = text, keyText = key) => {
    const arr = parse(arrText);
    if (arr.length < 2 || arr.length > 20) { setError('Please enter between 2 and 20 numbers.'); return; }
    if (arr.some((x) => x < 0 || x > 999)) { setError('Use numbers from 0 to 999.'); return; }
    setError('');
    if (isSearch) {
      let k = parseInt(keyText, 10);
      if (!Number.isFinite(k)) {
        k = arr[Math.floor(Math.random() * arr.length)];
        setKey(String(k));
      }
      p.load(algo === 'linear' ? linearSearch(arr, k) : binarySearch(arr, k));
    } else {
      p.load(SORTERS[algo](arr));
    }
  };

  // build once on mount
  useEffect(() => { build(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const f = p.frame;
  const max = useMemo(() => (f ? Math.max(...f.a, 1) : 1), [f]);

  const preset = (kind) => {
    const n = 10;
    let a = randArr(n);
    if (kind === 'sorted') a.sort((x, y) => x - y);
    if (kind === 'reverse') a.sort((x, y) => y - x);
    if (kind === 'nearly') { a.sort((x, y) => x - y); [a[2], a[3]] = [a[3], a[2]]; }
    const t = a.join(', ');
    setText(t);
    build(t, isSearch ? '' : key);
  };

  return (
    <div className="sim">
      <div className="sim-toolbar">
        <label className="field grow">Array (2–20 numbers)
          <input className="grow" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && build()} aria-label="Array values" />
        </label>
        {isSearch && (
          <label className="field">Key
            <input style={{ width: 90 }} value={key} onChange={(e) => setKey(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && build()} placeholder="e.g. 42" aria-label="Search key" />
          </label>
        )}
        <button className="btn" onClick={() => build()}>{isSearch ? 'Search' : 'Load'}</button>
        <button className="btn ghost" onClick={() => preset('random')}>🎲 Random</button>
        {!isSearch && (
          <select aria-label="Sample input" onChange={(e) => { if (e.target.value) preset(e.target.value); e.target.value = ''; }} defaultValue="">
            <option value="">Sample input…</option>
            <option value="sorted">Already sorted</option>
            <option value="reverse">Reverse sorted</option>
            <option value="nearly">Nearly sorted</option>
          </select>
        )}
      </div>
      {error && <div className="msg err">{error}</div>}

      <div className="sim-main">
        <div className="sim" style={{ alignContent: 'start' }}>
          <Message frame={f} />
          <div className="stage">
            {f && (
              <div className="bars" role="img" aria-label={`Array: ${f.a.join(', ')}`}>
                {f.a.map((v, k) => {
                  let cls = '';
                  if (f.done.includes(k)) cls = 'd';
                  if (f.p === k) cls = 'p';
                  if (f.c.includes(k)) cls = 'c';
                  if (f.s.includes(k)) cls = 's';
                  if (f.f === k) cls = 'f';
                  const dim = f.dim && f.dim.includes(k);
                  const inRange = f.r && k >= f.r[0] && k <= f.r[1];
                  const labels = [];
                  if (algo === 'binary' && f.r) {
                    if (k === f.r[0]) labels.push('low');
                    if (k === f.r[1]) labels.push('high');
                  }
                  if (algo === 'binary' && f.c.includes(k)) labels.push('mid');
                  if (algo === 'linear' && f.c.includes(k)) labels.push('i');
                  return (
                    <div key={k} className={`bar-col ${dim ? 'dim' : ''} ${inRange && !isSearch ? 'inrange' : ''}`}>
                      {labels.length > 0 && <span className="ptr">{labels.join('/')}</span>}
                      <span className="bar-val">{v}</span>
                      <div className={`bar ${cls}`} style={{ height: `${Math.max(4, (v / max) * 190)}px` }} />
                      <span className="bar-idx">{k}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          <PlayerControls p={p} />
          <div className="legend">
            <span><i style={{ background: 'var(--bar)' }} />Unsorted</span>
            <span><i style={{ background: 'var(--compare)' }} />Comparing</span>
            {!isSearch && <span><i style={{ background: 'var(--swap)' }} />Swap / write</span>}
            {!isSearch && <span><i style={{ background: 'var(--pivot)' }} />{algo === 'insertion' ? 'Key' : algo === 'selection' ? 'Current min' : 'Pivot'}</span>}
            {!isSearch && <span><i style={{ background: 'var(--sorted)' }} />Final position</span>}
            {isSearch && <span><i style={{ background: 'var(--found)' }} />Found</span>}
          </div>
        </div>
        <div className="side-panels">
          <Pseudocode lines={exp.pseudo} active={f ? f.l : -1} />
          <div className="panel">
            <h6>Counters</h6>
            <div className="counters">
              <span>Comparisons: <b>{f ? f.cmp : 0}</b></span>
              {!isSearch && <span>Swaps / writes: <b>{f ? f.sw : 0}</b></span>}
              <span>n = <b>{f ? f.a.length : 0}</b></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
