/*
 * Graph algorithms as step generators.
 * Graph: { nodes:[{id,label,x,y}], edges:[{u,v,w}], weighted }
 * Frame: { visited:[], current, frontier:[], order:[], tree:[edgeKey],
 *          active:edgeKey, rejected:[edgeKey], dist:{}, prev:{}, done:[],
 *          edgeList, mstWeight, l, m }
 */

export const ek = (u, v) => (u < v ? `${u}-${v}` : `${v}-${u}`);

export function adjacency(g) {
  const adj = {};
  g.nodes.forEach((n) => { adj[n.id] = []; });
  g.edges.forEach(({ u, v, w }) => {
    adj[u].push({ v, w });
    adj[v].push({ v: u, w });
  });
  Object.values(adj).forEach((list) => list.sort((a, b) => a.v - b.v));
  return adj;
}

const label = (g, id) => g.nodes.find((n) => n.id === id).label;

export function bfs(g, s) {
  const adj = adjacency(g);
  const L = (id) => label(g, id);
  const visited = [s];
  const q = [s];
  const order = [];
  const tree = [];
  const steps = [];
  const push = (o) => steps.push({ visited: visited.slice(), frontier: q.slice(), order: order.slice(), tree: tree.slice(), ...o });
  push({ l: 1, current: s, m: `Mark ${L(s)} visited and enqueue it.` });
  while (q.length) {
    const u = q.shift();
    order.push(u);
    push({ l: 3, current: u, m: `Dequeue ${L(u)} and visit it.` });
    for (const { v } of adj[u]) {
      if (!visited.includes(v)) {
        visited.push(v);
        q.push(v);
        tree.push(ek(u, v));
        push({ l: 5, current: u, active: ek(u, v), m: `${L(v)} not visited: mark it and enqueue. Queue: [${q.map(L).join(', ')}]` });
      } else {
        push({ l: 4, current: u, active: ek(u, v), m: `${L(v)} already visited, skip.` });
      }
    }
  }
  push({ l: 6, m: `BFS order: ${order.map(L).join(' → ')}` });
  return steps;
}

export function dfs(g, s) {
  const adj = adjacency(g);
  const L = (id) => label(g, id);
  const visited = [];
  const stack = [];
  const order = [];
  const tree = [];
  const steps = [];
  const push = (o) => steps.push({ visited: visited.slice(), frontier: stack.slice(), order: order.slice(), tree: tree.slice(), ...o });
  const rec = (u) => {
    visited.push(u);
    order.push(u);
    stack.push(u);
    push({ l: 1, current: u, m: `DFS(${L(u)}): mark visited. Call stack: [${stack.map(L).join(', ')}]` });
    for (const { v } of adj[u]) {
      if (!visited.includes(v)) {
        tree.push(ek(u, v));
        push({ l: 4, current: u, active: ek(u, v), m: `${L(v)} not visited, go deeper: DFS(${L(v)}).` });
        rec(v);
        push({ l: 2, current: u, m: `Back at ${L(u)}. Check its remaining neighbours.` });
      } else {
        push({ l: 3, current: u, active: ek(u, v), m: `${L(v)} already visited, skip.` });
      }
    }
    stack.pop();
    push({ l: 5, current: u, m: `All neighbours of ${L(u)} done. Backtrack.` });
  };
  rec(s);
  push({ l: 5, m: `DFS order: ${order.map(L).join(' → ')}` });
  return steps;
}

export function dijkstra(g, s) {
  const adj = adjacency(g);
  const L = (id) => label(g, id);
  const dist = {};
  const prev = {};
  g.nodes.forEach((n) => { dist[n.id] = Infinity; prev[n.id] = null; });
  dist[s] = 0;
  const done = [];
  const steps = [];
  const treeEdges = () => Object.entries(prev).filter(([, p]) => p !== null).map(([v, p]) => ek(+v, p));
  const push = (o) => steps.push({ visited: done.slice(), done: done.slice(), dist: { ...dist }, prev: { ...prev }, tree: treeEdges(), frontier: [], order: done.slice(), ...o });
  push({ l: 1, current: s, m: `dist[${L(s)}] = 0, every other distance = ∞.` });
  while (done.length < g.nodes.length) {
    let u = null;
    g.nodes.forEach((n) => {
      if (!done.includes(n.id) && (u === null || dist[n.id] < dist[u])) u = n.id;
    });
    if (u === null || dist[u] === Infinity) break;
    done.push(u);
    push({ l: 3, current: u, m: `Pick unvisited node with smallest distance: ${L(u)} (${dist[u]}). Mark it final.` });
    for (const { v, w } of adj[u]) {
      if (done.includes(v)) continue;
      const nd = dist[u] + w;
      if (nd < dist[v]) {
        const old = dist[v];
        dist[v] = nd;
        prev[v] = u;
        push({ l: 6, current: u, active: ek(u, v), m: `Relax ${L(u)}→${L(v)}: ${dist[u]} + ${w} = ${nd} < ${old === Infinity ? '∞' : old}. Update dist[${L(v)}] = ${nd}.` });
      } else {
        push({ l: 5, current: u, active: ek(u, v), m: `${L(u)}→${L(v)}: ${dist[u]} + ${w} = ${nd} is not better than ${dist[v]}. No change.` });
      }
    }
  }
  push({ l: 7, m: `Done. Shortest distances from ${L(s)}: ${g.nodes.map((n) => `${n.label}=${dist[n.id] === Infinity ? '∞' : dist[n.id]}`).join(', ')}` });
  return steps;
}

export function kruskal(g) {
  const L = (id) => label(g, id);
  const parent = {};
  g.nodes.forEach((n) => { parent[n.id] = n.id; });
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  const sorted = g.edges.slice().sort((a, b) => a.w - b.w || a.u - b.u);
  const edgeList = sorted.map((e) => ({ key: ek(e.u, e.v), text: `${L(e.u)}–${L(e.v)} (${e.w})`, status: '' }));
  const tree = [];
  const rejected = [];
  let total = 0;
  const steps = [];
  const visitedNodes = () => [...new Set(tree.flatMap((k) => k.split('-').map(Number)))];
  const push = (o) => steps.push({ visited: visitedNodes(), tree: tree.slice(), rejected: rejected.slice(), edgeList: edgeList.map((e) => ({ ...e })), mstWeight: total, frontier: [], order: [], ...o });
  push({ l: 1, m: `Sort all ${sorted.length} edges by weight. Every node starts in its own set.` });
  for (let i = 0; i < sorted.length; i++) {
    const { u, v, w } = sorted[i];
    edgeList[i].status = 'checking';
    push({ l: 2, active: ek(u, v), m: `Next lightest edge: ${L(u)}–${L(v)} with weight ${w}.` });
    if (find(u) !== find(v)) {
      parent[find(u)] = find(v);
      tree.push(ek(u, v));
      total += w;
      edgeList[i].status = 'taken';
      push({ l: 4, active: ek(u, v), m: `${L(u)} and ${L(v)} are in different sets. Add the edge. MST weight = ${total}.` });
    } else {
      rejected.push(ek(u, v));
      edgeList[i].status = 'rejected';
      push({ l: 5, active: ek(u, v), m: `${L(u)} and ${L(v)} are already connected. This edge would form a cycle, so skip it.` });
    }
    if (tree.length === g.nodes.length - 1) {
      for (let j = i + 1; j < sorted.length; j++) edgeList[j].status = 'unused';
      break;
    }
  }
  push({ l: 6, m: `MST complete with ${tree.length} edges and total weight ${total}.` });
  return steps;
}

/* ------------------------------ sample graphs ------------------------------ */
const P = [[300, 50], [140, 140], [460, 140], [60, 270], [230, 270], [380, 270], [540, 270], [300, 380]];
export function presetGraph(weighted) {
  const labels = 'ABCDEFGH';
  const nodes = P.map(([x, y], i) => ({ id: i, label: labels[i], x, y }));
  const e = weighted
    ? [[0, 1, 4], [0, 2, 2], [1, 2, 5], [1, 3, 10], [1, 4, 3], [2, 5, 8], [2, 6, 7], [4, 5, 1], [3, 7, 6], [4, 7, 9], [5, 7, 4], [6, 7, 3]]
    : [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [4, 5], [3, 7], [4, 7], [6, 7]];
  return { nodes, edges: e.map(([u, v, w]) => ({ u, v, w: w || 1 })), weighted };
}

export function randomGraph(n, weighted) {
  const labels = 'ABCDEFGHIJ';
  const cx = 300, cy = 215, r = 170;
  const nodes = Array.from({ length: n }, (_, i) => ({
    id: i,
    label: labels[i],
    x: Math.round(cx + r * Math.cos((2 * Math.PI * i) / n - Math.PI / 2)),
    y: Math.round(cy + r * Math.sin((2 * Math.PI * i) / n - Math.PI / 2)),
  }));
  const keys = new Set();
  const edges = [];
  const add = (u, v) => {
    if (u === v || keys.has(ek(u, v))) return;
    keys.add(ek(u, v));
    edges.push({ u, v, w: weighted ? 1 + Math.floor(Math.random() * 12) : 1 });
  };
  for (let i = 1; i < n; i++) add(i, Math.floor(Math.random() * i)); // spanning tree keeps it connected
  const extra = Math.floor(n * 0.6);
  for (let k = 0; k < extra; k++) add(Math.floor(Math.random() * n), Math.floor(Math.random() * n));
  return { nodes, edges, weighted };
}
