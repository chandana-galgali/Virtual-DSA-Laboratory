/*
 * Hash table with three collision strategies:
 *   linear    – h(k, i) = (k mod m + i) mod m
 *   quadratic – h(k, i) = (k mod m + i²) mod m
 *   chaining  – each slot holds a list of keys
 * Frames: { table, mode, probe, hlKey, ok, err, l, m }
 */
export const DELETED = '__DEL__';

export class HashTable {
  constructor(m = 10, mode = 'linear') {
    this.m = m;
    this.mode = mode;
    this.table = mode === 'chaining' ? Array.from({ length: m }, () => []) : Array(m).fill(null);
  }
  snap(o) {
    const table = this.mode === 'chaining' ? this.table.map((c) => c.slice()) : this.table.slice();
    return { table, mode: this.mode, ...o };
  }
  count() {
    return this.mode === 'chaining'
      ? this.table.reduce((s, c) => s + c.length, 0)
      : this.table.filter((x) => x !== null && x !== DELETED).length;
  }
  probeIdx(k, i) {
    const h = ((k % this.m) + this.m) % this.m;
    return this.mode === 'quadratic' ? (h + i * i) % this.m : (h + i) % this.m;
  }
  formula(k, i) {
    const h = ((k % this.m) + this.m) % this.m;
    if (i === 0) return `h(${k}) = ${k} mod ${this.m} = ${h}`;
    return this.mode === 'quadratic'
      ? `(${h} + ${i}²) mod ${this.m} = ${this.probeIdx(k, i)}`
      : `(${h} + ${i}) mod ${this.m} = ${this.probeIdx(k, i)}`;
  }

  insert(k) {
    const f = [];
    if (this.mode === 'chaining') {
      const idx = this.probeIdx(k, 0);
      f.push(this.snap({ l: 1, probe: idx, m: `${this.formula(k, 0)}.` }));
      if (this.table[idx].includes(k)) {
        f.push(this.snap({ l: 1, probe: idx, err: true, m: `${k} already exists in chain ${idx}.` }));
        return f;
      }
      this.table[idx].push(k);
      f.push(this.snap({ l: 2, probe: idx, hlKey: k, ok: true, m: `Append ${k} to the chain at slot ${idx}.` }));
      return f;
    }
    let firstFree = -1;
    for (let i = 0; i < this.m; i++) {
      const idx = this.probeIdx(k, i);
      const v = this.table[idx];
      f.push(this.snap({ l: i === 0 ? 1 : 3, probe: idx, m: `${this.formula(k, i)}. Slot ${idx} is ${v === null ? 'empty' : v === DELETED ? 'a deleted marker' : `taken by ${v}`}.` }));
      if (v === k) {
        f.push(this.snap({ l: 3, probe: idx, err: true, m: `${k} already exists.` }));
        return f;
      }
      if (v === DELETED && firstFree === -1) firstFree = idx;
      if (v === null) {
        const at = firstFree === -1 ? idx : firstFree;
        this.table[at] = k;
        f.push(this.snap({ l: 4, probe: at, hlKey: k, ok: true, m: `Store ${k} at slot ${at}${i ? ` after ${i} collision(s)` : ''}.` }));
        return f;
      }
    }
    if (firstFree !== -1) {
      this.table[firstFree] = k;
      f.push(this.snap({ l: 4, probe: firstFree, hlKey: k, ok: true, m: `Store ${k} at reusable slot ${firstFree}.` }));
      return f;
    }
    f.push(this.snap({ l: 5, err: true, m: this.mode === 'quadratic' ? `No free slot reached by quadratic probing. Table is full or probing cycled.` : 'Table is full. Cannot insert.' }));
    return f;
  }

  search(k, forDelete = false) {
    const f = [];
    if (this.mode === 'chaining') {
      const idx = this.probeIdx(k, 0);
      f.push(this.snap({ l: 7, probe: idx, m: `${this.formula(k, 0)}. Scan chain ${idx}.` }));
      const pos = this.table[idx].indexOf(k);
      if (pos === -1) { f.push(this.snap({ l: 9, probe: idx, err: true, m: `${k} not found in chain ${idx}.` })); return { f, idx: -1 }; }
      f.push(this.snap({ l: 8, probe: idx, hlKey: k, ok: true, m: `Found ${k} in chain ${idx} at position ${pos}.` }));
      return { f, idx };
    }
    for (let i = 0; i < this.m; i++) {
      const idx = this.probeIdx(k, i);
      const v = this.table[idx];
      f.push(this.snap({ l: 7, probe: idx, m: `${this.formula(k, i)}. Slot ${idx}: ${v === null ? 'empty' : v === DELETED ? 'deleted marker, keep probing' : v}.` }));
      if (v === k) { f.push(this.snap({ l: 8, probe: idx, hlKey: k, ok: true, m: `Found ${k} at slot ${idx}.` })); return { f, idx }; }
      if (v === null) break;
    }
    f.push(this.snap({ l: 9, err: true, m: `${k} not found.${forDelete ? ' Nothing to delete.' : ''}` }));
    return { f, idx: -1 };
  }

  remove(k) {
    const { f, idx } = this.search(k, true);
    if (idx === -1) return f;
    if (this.mode === 'chaining') {
      this.table[idx] = this.table[idx].filter((x) => x !== k);
      f.push(this.snap({ l: 10, probe: idx, m: `Remove ${k} from chain ${idx}.` }));
    } else {
      this.table[idx] = DELETED;
      f.push(this.snap({ l: 10, probe: idx, m: `Mark slot ${idx} as DELETED so later searches keep probing past it.` }));
    }
    return f;
  }
}
