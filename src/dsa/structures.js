/*
 * Linear data structures: Stack, Circular Queue, Singly Linked List.
 * Every operation updates the structure AND returns a list of frames
 * (snapshots + message + pseudocode line) that the simulator animates.
 */

/* ---------------------------- STACK (array) ---------------------------- */
export class Stack {
  constructor(capacity = 6) {
    this.capacity = capacity;
    this.items = [];
  }
  get top() { return this.items.length - 1; }
  snap(o) { return { items: this.items.slice(), top: this.top, cap: this.capacity, ...o }; }

  push(x) {
    const f = [this.snap({ l: 1, m: `PUSH(${x}): check if top = MAX-1 (${this.top} = ${this.capacity - 1}?).` })];
    if (this.top === this.capacity - 1) {
      f.push(this.snap({ l: 1, err: true, m: 'Stack Overflow! The stack is full, so nothing is pushed.' }));
      return f;
    }
    this.items.push(x);
    f.push(this.snap({ l: 2, hl: this.top, m: `top = ${this.top}. S[${this.top}] = ${x}.` }));
    return f;
  }

  pop() {
    const f = [this.snap({ l: 4, m: `POP(): check if top = -1 (top is ${this.top}).` })];
    if (this.top === -1) {
      f.push(this.snap({ l: 4, err: true, m: 'Stack Underflow! The stack is empty.' }));
      return f;
    }
    const x = this.items[this.top];
    f.push(this.snap({ l: 5, hl: this.top, out: true, m: `x = S[${this.top}] = ${x}.` }));
    this.items.pop();
    f.push(this.snap({ l: 5, m: `top = ${this.top}. Popped ${x}.`, result: x }));
    return f;
  }

  peek() {
    if (this.top === -1) return [this.snap({ l: 6, err: true, m: 'PEEK(): the stack is empty.' })];
    return [this.snap({ l: 6, hl: this.top, m: `PEEK(): top element is ${this.items[this.top]}.` })];
  }
}

/* --------------------------- CIRCULAR QUEUE ---------------------------- */
export class CircularQueue {
  constructor(size = 8) {
    this.size = size;
    this.q = Array(size).fill(null);
    this.front = -1;
    this.rear = -1;
  }
  snap(o) { return { q: this.q.slice(), front: this.front, rear: this.rear, size: this.size, ...o }; }
  count() {
    if (this.front === -1) return 0;
    return ((this.rear - this.front + this.size) % this.size) + 1;
  }

  enqueue(x) {
    const N = this.size;
    const f = [this.snap({ l: 1, m: `ENQUEUE(${x}): is (rear+1) % N = front? (${(this.rear + 1) % N} = ${this.front}?)` })];
    if ((this.rear + 1) % N === this.front) {
      f.push(this.snap({ l: 1, err: true, m: 'Queue Overflow! All slots are full.' }));
      return f;
    }
    if (this.front === -1) {
      this.front = 0;
      f.push(this.snap({ l: 2, m: 'Queue was empty, so set front = 0.' }));
    }
    this.rear = (this.rear + 1) % N;
    this.q[this.rear] = x;
    f.push(this.snap({ l: 3, hl: this.rear, m: `rear = ${this.rear}. Q[${this.rear}] = ${x}.` }));
    return f;
  }

  dequeue() {
    const N = this.size;
    const f = [this.snap({ l: 5, m: `DEQUEUE(): is front = -1? (front is ${this.front})` })];
    if (this.front === -1) {
      f.push(this.snap({ l: 5, err: true, m: 'Queue Underflow! The queue is empty.' }));
      return f;
    }
    const x = this.q[this.front];
    f.push(this.snap({ l: 6, hl: this.front, out: true, m: `x = Q[${this.front}] = ${x}.` }));
    this.q[this.front] = null;
    if (this.front === this.rear) {
      this.front = this.rear = -1;
      f.push(this.snap({ l: 7, m: `That was the last element. Reset front = rear = -1. Removed ${x}.`, result: x }));
    } else {
      this.front = (this.front + 1) % N;
      f.push(this.snap({ l: 8, m: `front = (front+1) % ${N} = ${this.front}. Removed ${x}.`, result: x }));
    }
    return f;
  }
}

/* ------------------------- SINGLY LINKED LIST -------------------------- */
let nodeId = 1;
const addr = () => '0x' + (0x1a0 + (nodeId * 0x18)).toString(16).toUpperCase();

export class LinkedList {
  constructor(values = []) {
    this.nodes = [];
    values.forEach((v) => this.nodes.push(this.make(v)));
  }
  make(v) { const n = { id: nodeId, val: v, addr: addr() }; nodeId++; return n; }
  snap(o) { return { nodes: this.nodes.map((n) => ({ ...n })), ...o }; }

  insertHead(v) {
    const node = this.make(v);
    const f = [this.snap({ l: 1, ghost: node, m: `Create new node ${v} at address ${node.addr}.` })];
    f.push(this.snap({ l: 2, ghost: node, ghostLink: true, m: `newNode.next = head (${this.nodes[0] ? this.nodes[0].val : 'NULL'}).` }));
    this.nodes.unshift(node);
    f.push(this.snap({ l: 3, hl: [0], m: `head = newNode. ${v} is now the first node.` }));
    return f;
  }

  insertTail(v) {
    const node = this.make(v);
    const f = [this.snap({ l: 1, ghost: node, m: `Create new node ${v}.` })];
    if (!this.nodes.length) {
      this.nodes.push(node);
      f.push(this.snap({ l: 5, hl: [0], m: 'List was empty, so head = newNode.' }));
      return f;
    }
    for (let i = 0; i < this.nodes.length; i++) {
      f.push(this.snap({ l: 6, cur: i, ghost: node, m: i === this.nodes.length - 1 ? `temp at ${this.nodes[i].val}; temp.next is NULL, so stop.` : `temp at ${this.nodes[i].val}; move to next.` }));
    }
    this.nodes.push(node);
    f.push(this.snap({ l: 7, hl: [this.nodes.length - 1], m: `temp.next = newNode. ${v} added at the end.` }));
    return f;
  }

  insertAt(pos, v) {
    if (pos <= 0) return this.insertHead(v);
    if (pos > this.nodes.length) {
      return [this.snap({ l: 8, err: true, m: `Position ${pos} is invalid. Valid positions are 0 to ${this.nodes.length}.` })];
    }
    if (pos === this.nodes.length) return this.insertTail(v);
    const node = this.make(v);
    const f = [this.snap({ l: 1, ghost: node, m: `Create new node ${v}. Walk to position ${pos - 1}.` })];
    for (let i = 0; i < pos; i++) f.push(this.snap({ l: 9, cur: i, ghost: node, m: `temp at index ${i} (${this.nodes[i].val}).` }));
    f.push(this.snap({ l: 10, cur: pos - 1, ghost: node, ghostLink: true, m: `newNode.next = temp.next (${this.nodes[pos].val}).` }));
    this.nodes.splice(pos, 0, node);
    f.push(this.snap({ l: 11, hl: [pos], m: `temp.next = newNode. ${v} inserted at position ${pos}.` }));
    return f;
  }

  deleteValue(v) {
    const f = [];
    if (!this.nodes.length) return [this.snap({ l: 12, err: true, m: 'List is empty. Nothing to delete.' })];
    for (let i = 0; i < this.nodes.length; i++) {
      f.push(this.snap({ l: 13, cur: i, m: `Is ${this.nodes[i].val} = ${v}?` }));
      if (this.nodes[i].val === v) {
        f.push(this.snap({ l: 14, del: i, m: i === 0 ? `Found at head. head = head.next.` : `Found. prev.next = node.next (skip ${v}).` }));
        this.nodes.splice(i, 1);
        f.push(this.snap({ l: 15, m: `Node ${v} deleted and its memory freed.` }));
        return f;
      }
    }
    f.push(this.snap({ l: 16, err: true, m: `${v} not found in the list.` }));
    return f;
  }

  search(v) {
    const f = [];
    for (let i = 0; i < this.nodes.length; i++) {
      f.push(this.snap({ l: 13, cur: i, m: `Is ${this.nodes[i].val} = ${v}?` }));
      if (this.nodes[i].val === v) {
        f.push(this.snap({ l: 17, found: i, m: `Found ${v} at position ${i}.` }));
        return f;
      }
    }
    f.push(this.snap({ l: 16, err: true, m: `${v} not found after visiting ${this.nodes.length} node(s).` }));
    return f;
  }

  reverse() {
    const n = this.nodes.length;
    const f = [this.snap({ l: 18, rev: 0, ptr: { curr: 0 }, m: 'prev = NULL, curr = head.' })];
    for (let i = 0; i < n; i++) {
      f.push(this.snap({ l: 19, rev: i, ptr: { prev: i - 1, curr: i, next: i + 1 < n ? i + 1 : null }, m: `next = curr.next (${i + 1 < n ? this.nodes[i + 1].val : 'NULL'}).` }));
      f.push(this.snap({ l: 20, rev: i + 1, ptr: { prev: i - 1, curr: i, next: i + 1 < n ? i + 1 : null }, m: `curr.next = prev (${i > 0 ? this.nodes[i - 1].val : 'NULL'}). Link reversed.` }));
    }
    this.nodes.reverse();
    f.push(this.snap({ l: 21, hl: [0], m: 'curr is NULL, so head = prev. The list is reversed.' }));
    return f;
  }
}
