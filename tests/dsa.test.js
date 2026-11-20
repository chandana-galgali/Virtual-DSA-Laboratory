/* Run with: npm test  — checks every algorithm gives correct results. */
import assert from 'node:assert/strict';
import { SORTERS } from '../src/dsa/sorting.js';
import { linearSearch, binarySearch } from '../src/dsa/searching.js';
import { Stack, CircularQueue, LinkedList } from '../src/dsa/structures.js';
import { BST } from '../src/dsa/bst.js';
import { HashTable } from '../src/dsa/hashing.js';
import { bfs, dfs, dijkstra, kruskal, presetGraph, randomGraph } from '../src/dsa/graphs.js';
import { infixToPostfix, evaluatePostfix } from '../src/dsa/infix.js';

const last = (a) => a[a.length - 1];
let passed = 0;
const test = (name, fn) => { fn(); passed++; console.log('  ✔', name); };

test('all six sorts match Array.sort on 500 random arrays', () => {
  for (let t = 0; t < 500; t++) {
    const a = Array.from({ length: 1 + Math.floor(Math.random() * 15) }, () => Math.floor(Math.random() * 50));
    const want = a.slice().sort((x, y) => x - y);
    for (const [name, sort] of Object.entries(SORTERS)) assert.deepEqual(last(sort(a)).a, want, name);
  }
});
test('linear and binary search', () => {
  assert.equal(last(linearSearch([4, 9, 7, 1], 7)).f, 2);
  assert.equal(last(linearSearch([4, 9, 7, 1], 5)).f, undefined);
  assert.equal(last(binarySearch([5, 12, 19, 27, 34], 27)).f, 3);
  assert.equal(last(binarySearch([5, 12, 19, 27, 34], 6)).f, undefined);
});
test('stack overflow / underflow', () => {
  const s = new Stack(2); s.push(1); s.push(2);
  assert.ok(last(s.push(3)).err);
  assert.equal(last(s.pop()).result, 2); s.pop();
  assert.ok(last(s.pop()).err);
});
test('circular queue wraps around', () => {
  const q = new CircularQueue(3); q.enqueue(1); q.enqueue(2); q.enqueue(3);
  assert.ok(last(q.enqueue(4)).err);
  assert.equal(last(q.dequeue()).result, 1);
  q.enqueue(4);
  assert.equal(q.rear, 0);
});
test('linked list insert / delete / reverse', () => {
  const l = new LinkedList([1, 2, 3]); l.insertAt(1, 9); l.insertHead(0); l.deleteValue(2); l.reverse();
  assert.deepEqual(l.nodes.map((n) => n.val), [3, 9, 1, 0]);
});
test('BST delete cases and traversals', () => {
  const b = new BST([50, 30, 70, 20, 40, 60, 80]);
  b.remove(20); b.remove(30); b.remove(50);
  assert.deepEqual(last(b.traverse('inorder')).out, [40, 60, 70, 80]);
  assert.deepEqual(last(new BST([2, 1, 3]).traverse('postorder')).out, [1, 3, 2]);
});
test('hashing: linear, quadratic, chaining', () => {
  const lin = new HashTable(10, 'linear'); [23, 43, 13].forEach((k) => lin.insert(k));
  assert.deepEqual(lin.table.slice(3, 6), [23, 43, 13]);
  lin.remove(43);
  assert.equal(lin.search(13).idx, 5);
  const qd = new HashTable(7, 'quadratic'); [10, 17, 24].forEach((k) => qd.insert(k));
  assert.equal(qd.table[0], 24);
  const ch = new HashTable(10, 'chaining'); [23, 43].forEach((k) => ch.insert(k));
  assert.deepEqual(ch.table[3], [23, 43]);
});
test('graph algorithms on the sample graphs', () => {
  const g = presetGraph(false); const w = presetGraph(true);
  assert.deepEqual(last(bfs(g, 0)).order, [0, 1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(last(dfs(g, 0)).order, [0, 1, 3, 7, 4, 5, 2, 6]);
  assert.deepEqual(Object.values(last(dijkstra(w, 0)).dist), [0, 4, 2, 14, 7, 8, 9, 12]);
  assert.equal(last(kruskal(w)).mstWeight, 23);
  for (let t = 0; t < 50; t++) {
    const r = randomGraph(8, true);
    assert.equal(last(kruskal(r)).tree.length, 7);
    assert.equal(last(bfs(r, 0)).order.length, 8);
  }
});
test('infix to postfix and evaluation', () => {
  assert.equal(last(infixToPostfix('A+B*(C-D)/E')).out.join(''), 'ABCD-*E/+');
  assert.equal(last(infixToPostfix('A^B^C')).out.join(''), 'ABC^^');
  const p = last(infixToPostfix('(12+3)*4-6/2')).out;
  assert.equal(last(evaluatePostfix(p)).stack[0], 57);
  assert.ok(last(infixToPostfix('(A+B')).err);
});
console.log(`\n${passed} test groups passed.`);
