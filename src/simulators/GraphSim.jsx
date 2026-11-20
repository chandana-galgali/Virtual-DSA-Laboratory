import { useEffect, useState } from 'react';
import { bfs, dfs, dijkstra, kruskal, presetGraph, randomGraph, ek } from '../dsa/graphs.js';
import { useStepPlayer, PlayerControls, Pseudocode, Message } from '../components/StepPlayer.jsx';

const RUN = { bfs, dfs, dijkstra, kruskal };

export default function GraphSim({ exp }) {
  const algo = exp.sim.algo;
  const weighted = algo === 'dijkstra' || algo === 'kruskal';
  const [g, setG] = useState(() => presetGraph(weighted));
  const [start, setStart] = useState(0);
  const p = useStepPlayer();

  const build = (graph = g, s = start) => p.load(RUN[algo](graph, s));
  useEffect(() => { build(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const newGraph = (kind) => {
    const graph = kind === 'preset' ? presetGraph(weighted) : randomGraph(6 + Math.floor(Math.random() * 3), weighted);
    setG(graph);
    setStart(0);
    build(graph, 0);
  };

  const f = p.frame;
  const L = (id) => g.nodes[id].label;
  const nodeCls = (id) => {
    if (!f) return '';
    if (f.current === id) return 'current';
    if (f.visited.includes(id)) return 'visited';
    if (f.frontier && f.frontier.includes(id)) return 'frontier';
    return '';
  };
  const edgeCls = (key) => {
    if (!f) return '';
    if (f.active === key) return 'active';
    if (f.tree && f.tree.includes(key)) return 'tree';
    if (f.rejected && f.rejected.includes(key)) return 'rejected';
    return '';
  };

  return (
    <div className="sim">
      <div className="sim-toolbar">
        {algo !== 'kruskal' && (
          <label className="field">{algo === 'dijkstra' ? 'Source' : 'Start vertex'}
            <select value={start} onChange={(e) => { setStart(+e.target.value); build(g, +e.target.value); }}>
              {g.nodes.map((n) => <option key={n.id} value={n.id}>{n.label}</option>)}
            </select>
          </label>
        )}
        <button className="btn ghost" onClick={() => newGraph('preset')}>Sample graph</button>
        <button className="btn ghost" onClick={() => newGraph('random')}>🎲 Random graph</button>
        <span className="grow" />
        <span style={{ fontSize: 13, color: 'var(--muted)' }}>V = {g.nodes.length}, E = {g.edges.length}{weighted ? ', weighted' : ', unweighted'}</span>
      </div>
      <div className="sim-main">
        <div className="sim" style={{ alignContent: 'start' }}>
          <Message frame={f} />
          <div className="stage svgbox">
            <svg viewBox="0 0 600 430" role="img" aria-label="Graph">
              {g.edges.map((e) => {
                const a = g.nodes[e.u];
                const b = g.nodes[e.v];
                const key = ek(e.u, e.v);
                const mx = (a.x + b.x) / 2;
                const my = (a.y + b.y) / 2;
                return (
                  <g key={key} className={`gedge ${edgeCls(key)}`}>
                    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
                    {weighted && (
                      <>
                        <rect x={mx - 13} y={my - 11} width="26" height="22" rx="6" />
                        <text x={mx} y={my}>{e.w}</text>
                      </>
                    )}
                  </g>
                );
              })}
              {g.nodes.map((n) => (
                <g key={n.id} className={`gnode ${nodeCls(n.id)}`} transform={`translate(${n.x},${n.y})`}>
                  <circle r="22" />
                  <text>{n.label}</text>
                  {algo === 'dijkstra' && f && f.dist && (
                    <text className="dist" y="-32">{f.dist[n.id] === Infinity ? '∞' : f.dist[n.id]}</text>
                  )}
                </g>
              ))}
            </svg>
          </div>
          <PlayerControls p={p} />
          <div className="legend">
            <span><i style={{ background: 'var(--compare)' }} />Current vertex / edge</span>
            <span><i style={{ background: 'var(--brand)' }} />{algo === 'dijkstra' ? 'Final (done)' : algo === 'kruskal' ? 'In MST' : 'Visited'}</span>
            {(algo === 'bfs' || algo === 'dfs') && <span><i style={{ background: '#ede5fb', border: '1px solid var(--pivot)' }} />{algo === 'bfs' ? 'In queue' : 'On call stack'}</span>}
            <span><i style={{ background: 'var(--sorted)' }} />{algo === 'kruskal' ? 'MST edge' : algo === 'dijkstra' ? 'Shortest-path tree' : `${algo.toUpperCase()} tree edge`}</span>
            {algo === 'kruskal' && <span><i style={{ background: 'var(--swap)' }} />Rejected (cycle)</span>}
          </div>
        </div>
        <div className="side-panels">
          <Pseudocode lines={exp.pseudo} active={f ? f.l : -1} />
          {algo === 'bfs' && (
            <div className="panel"><h6>Queue (front → rear)</h6>
              <div className="chips">{f && f.frontier.length ? f.frontier.map((v) => <span key={v} className="alt">{L(v)}</span>) : <em>empty</em>}</div>
            </div>
          )}
          {algo === 'dfs' && (
            <div className="panel"><h6>Call stack (bottom → top)</h6>
              <div className="chips">{f && f.frontier.length ? f.frontier.map((v) => <span key={v} className="alt">DFS({L(v)})</span>) : <em>empty</em>}</div>
            </div>
          )}
          {(algo === 'bfs' || algo === 'dfs') && (
            <div className="panel"><h6>Traversal order</h6>
              <div className="chips">{f && f.order.length ? f.order.map((v) => <span key={v}>{L(v)}</span>) : <em>not started</em>}</div>
            </div>
          )}
          {algo === 'dijkstra' && f && f.dist && (
            <div className="panel"><h6>Distance table</h6>
              <table className="dt">
                <thead><tr><th>Vertex</th><th>dist</th><th>prev</th><th>final?</th></tr></thead>
                <tbody>
                  {g.nodes.map((n) => (
                    <tr key={n.id} className={f.done.includes(n.id) ? 'final' : ''}>
                      <td>{n.label}</td>
                      <td>{f.dist[n.id] === Infinity ? '∞' : f.dist[n.id]}</td>
                      <td>{f.prev[n.id] === null ? '–' : L(f.prev[n.id])}</td>
                      <td>{f.done.includes(n.id) ? '✔' : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {algo === 'kruskal' && f && f.edgeList && (
            <div className="panel"><h6>Edges sorted by weight</h6>
              <div className="elist">
                {f.edgeList.map((e) => (
                  <div key={e.key} className={e.status}>
                    {e.text} {e.status === 'taken' ? '✔' : e.status === 'rejected' ? '✘ cycle' : e.status === 'checking' ? '← checking' : ''}
                  </div>
                ))}
              </div>
              <p style={{ margin: '8px 0 0' }}>MST weight so far: <b>{f.mstWeight}</b></p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
