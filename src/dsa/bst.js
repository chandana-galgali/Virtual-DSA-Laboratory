/*
 * Binary Search Tree with animated operations.
 * Nodes: { id, key, left, right }. Each operation returns frames:
 *   { tree, path:[ids], cur:id, found:id, del:id, out:[keys], l, m }
 */

let uid = 1;
const node = (key) => ({ id: uid++, key, left: null, right: null });
const clone = (n) => (n ? { id: n.id, key: n.key, left: clone(n.left), right: clone(n.right) } : null);

export class BST {
  constructor(keys = []) {
    this.root = null;
    keys.forEach((k) => this.insert(k));
  }
  snap(o) { return { tree: clone(this.root), path: [], out: [], ...o }; }

  insert(key) {
    const f = [];
    if (!this.root) {
      this.root = node(key);
      f.push(this.snap({ l: 1, cur: this.root.id, m: `Tree is empty. ${key} becomes the root.` }));
      return f;
    }
    let cur = this.root;
    const path = [];
    for (;;) {
      path.push(cur.id);
      if (key === cur.key) {
        f.push(this.snap({ l: 2, path: path.slice(), cur: cur.id, err: true, m: `${key} already exists. A BST does not store duplicates.` }));
        return f;
      }
      const goLeft = key < cur.key;
      f.push(this.snap({ l: goLeft ? 3 : 4, path: path.slice(), cur: cur.id, m: `${key} ${goLeft ? '<' : '>'} ${cur.key}, go ${goLeft ? 'left' : 'right'}.` }));
      const next = goLeft ? cur.left : cur.right;
      if (!next) {
        const n = node(key);
        if (goLeft) cur.left = n; else cur.right = n;
        f.push(this.snap({ l: 1, path: [...path, n.id], cur: n.id, m: `Empty spot found. Insert ${key} as the ${goLeft ? 'left' : 'right'} child of ${cur.key}.` }));
        return f;
      }
      cur = next;
    }
  }

  search(key) {
    const f = [];
    let cur = this.root;
    const path = [];
    while (cur) {
      path.push(cur.id);
      if (key === cur.key) {
        f.push(this.snap({ l: 7, path: path.slice(), found: cur.id, m: `Found ${key} after visiting ${path.length} node(s).` }));
        return f;
      }
      const goLeft = key < cur.key;
      f.push(this.snap({ l: goLeft ? 8 : 9, path: path.slice(), cur: cur.id, m: `${key} ${goLeft ? '<' : '>'} ${cur.key}, search the ${goLeft ? 'left' : 'right'} subtree.` }));
      cur = goLeft ? cur.left : cur.right;
    }
    f.push(this.snap({ l: 6, path, err: true, m: `Reached NULL. ${key} is not in the tree.` }));
    return f;
  }

  remove(key) {
    const f = [];
    let parent = null;
    let cur = this.root;
    const path = [];
    while (cur && cur.key !== key) {
      path.push(cur.id);
      f.push(this.snap({ l: 11, path: path.slice(), cur: cur.id, m: `${key} ${key < cur.key ? '<' : '>'} ${cur.key}, go ${key < cur.key ? 'left' : 'right'}.` }));
      parent = cur;
      cur = key < cur.key ? cur.left : cur.right;
    }
    if (!cur) {
      f.push(this.snap({ l: 11, path, err: true, m: `${key} is not in the tree. Nothing to delete.` }));
      return f;
    }
    path.push(cur.id);
    const replace = (p, child, withNode) => {
      if (!p) this.root = withNode;
      else if (p.left === child) p.left = withNode;
      else p.right = withNode;
    };
    if (!cur.left && !cur.right) {
      f.push(this.snap({ l: 12, path, del: cur.id, m: `Case 1: ${key} is a leaf. Simply remove it.` }));
      replace(parent, cur, null);
    } else if (!cur.left || !cur.right) {
      const child = cur.left || cur.right;
      f.push(this.snap({ l: 13, path, del: cur.id, cur: child.id, m: `Case 2: ${key} has one child (${child.key}). Link the parent to that child.` }));
      replace(parent, cur, child);
    } else {
      f.push(this.snap({ l: 14, path, del: cur.id, m: `Case 3: ${key} has two children. Find the inorder successor (smallest in right subtree).` }));
      let sp = cur;
      let s = cur.right;
      const sPath = path.slice();
      while (s.left) {
        sPath.push(s.id);
        f.push(this.snap({ l: 14, path: sPath.slice(), del: cur.id, cur: s.id, m: `${s.key} has a left child, keep going left.` }));
        sp = s;
        s = s.left;
      }
      sPath.push(s.id);
      f.push(this.snap({ l: 15, path: sPath, del: cur.id, cur: s.id, m: `Successor is ${s.key}. Copy ${s.key} into the node holding ${key}.` }));
      cur.key = s.key;
      if (sp === cur) sp.right = s.right; else sp.left = s.right;
      f.push(this.snap({ l: 16, cur: cur.id, m: `Delete the old successor node. ${key} is removed.` }));
      return f;
    }
    f.push(this.snap({ l: 16, m: `${key} deleted.` }));
    return f;
  }

  traverse(kind) {
    const f = [];
    const out = [];
    const lines = { inorder: 18, preorder: 19, postorder: 20, levelorder: 21 };
    const visit = (n) => {
      out.push(n.key);
      f.push(this.snap({ l: lines[kind], found: n.id, out: out.slice(), m: `Visit ${n.key}.` }));
    };
    const rec = (n) => {
      if (!n) return;
      if (kind === 'preorder') visit(n);
      if (n.left) f.push(this.snap({ l: lines[kind], cur: n.left.id, out: out.slice(), m: `Go to left child of ${n.key}.` }));
      rec(n.left);
      if (kind === 'inorder') visit(n);
      if (n.right) f.push(this.snap({ l: lines[kind], cur: n.right.id, out: out.slice(), m: `Go to right child of ${n.key}.` }));
      rec(n.right);
      if (kind === 'postorder') visit(n);
    };
    if (!this.root) return [this.snap({ l: lines[kind], err: true, m: 'Tree is empty.' })];
    if (kind === 'levelorder') {
      const q = [this.root];
      while (q.length) {
        const n = q.shift();
        visit(n);
        if (n.left) q.push(n.left);
        if (n.right) q.push(n.right);
      }
    } else rec(this.root);
    f.push(this.snap({ l: lines[kind], out, m: `${{ inorder: 'Inorder', preorder: 'Preorder', postorder: 'Postorder', levelorder: 'Level-order' }[kind]} traversal: ${out.join(' → ')}` }));
    return f;
  }

  stats() {
    const h = (n) => (n ? 1 + Math.max(h(n.left), h(n.right)) : 0);
    const c = (n) => (n ? 1 + c(n.left) + c(n.right) : 0);
    let mn = this.root, mx = this.root;
    while (mn && mn.left) mn = mn.left;
    while (mx && mx.right) mx = mx.right;
    return { height: h(this.root), count: c(this.root), min: mn ? mn.key : '-', max: mx ? mx.key : '-' };
  }
}

/* Gives every node an (x, y) position: x from inorder rank, y from depth. */
export function layoutTree(root) {
  const pos = [];
  let i = 0;
  const walk = (n, d, parent) => {
    if (!n) return;
    walk(n.left, d + 1, n);
    pos.push({ id: n.id, key: n.key, x: i++, y: d, parent: parent ? parent.id : null });
    walk(n.right, d + 1, n);
  };
  walk(root, 0, null);
  return pos;
}
