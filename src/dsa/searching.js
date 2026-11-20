/*
 * Searching algorithms as step generators (same frame format as sorting.js).
 * Extra fields: f – index where key was found, dim – indices ruled out.
 */

export function linearSearch(input, key) {
  const a = input.slice();
  const steps = [];
  let cmp = 0;
  const push = (o) => steps.push({ a, c: [], s: [], done: [], dim: [], cmp, sw: 0, ...o });
  push({ l: 0, m: `Search for ${key} by checking each element from left to right.` });
  for (let i = 0; i < a.length; i++) {
    cmp++;
    push({ l: 2, c: [i], dim: range(0, i), m: `Is A[${i}] = ${a[i]} equal to ${key}?` });
    if (a[i] === key) {
      push({ l: 3, f: i, dim: range(0, i), m: `Found ${key} at index ${i} after ${cmp} comparison(s).` });
      return steps;
    }
  }
  push({ l: 4, dim: range(0, a.length), m: `${key} is not in the array. Checked all ${a.length} elements.` });
  return steps;
}

export function binarySearch(input, key) {
  const a = input.slice().sort((x, y) => x - y);
  const steps = [];
  let cmp = 0;
  const outside = (lo, hi) => a.map((_, i) => i).filter((i) => i < lo || i > hi);
  const push = (o) => steps.push({ a, c: [], s: [], done: [], dim: [], cmp, sw: 0, ...o });
  push({ l: 0, m: `Binary search needs a sorted array, so the input was sorted. Search for ${key}.` });
  let lo = 0;
  let hi = a.length - 1;
  push({ l: 1, r: [lo, hi], m: `low = ${lo}, high = ${hi}.` });
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    cmp++;
    push({ l: 3, r: [lo, hi], c: [mid], dim: outside(lo, hi), m: `mid = (${lo} + ${hi}) / 2 = ${mid}. A[mid] = ${a[mid]}.` });
    if (a[mid] === key) {
      push({ l: 4, f: mid, dim: outside(mid, mid), m: `A[${mid}] = ${key}. Found at index ${mid} after ${cmp} comparison(s).` });
      return steps;
    }
    if (a[mid] < key) {
      lo = mid + 1;
      push({ l: 5, r: [lo, hi], dim: outside(lo, hi), m: `${a[mid]} < ${key}, so discard the left half. low = ${lo}.` });
    } else {
      hi = mid - 1;
      push({ l: 6, r: [lo, hi], dim: outside(lo, hi), m: `${a[mid]} > ${key}, so discard the right half. high = ${hi}.` });
    }
  }
  push({ l: 7, dim: a.map((_, i) => i), m: `low > high, so ${key} is not in the array.` });
  return steps;
}

function range(from, to) {
  const out = [];
  for (let i = from; i < to; i++) out.push(i);
  return out;
}
