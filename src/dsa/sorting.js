/*
 * Sorting algorithms written as "step generators".
 * Each function sorts a copy of the input and records every comparison,
 * swap and write as a frame. The simulator plays these frames back.
 *
 * Frame fields:
 *   a    – array snapshot          c    – indices being compared
 *   s    – indices swapped/written done – indices in final position
 *   p    – pivot index             r    – [lo, hi] active range
 *   l    – pseudocode line         m    – message shown to the student
 *   cmp  – comparisons so far      sw   – swaps / writes so far
 */

function recorder(input) {
  const a = input.slice();
  const steps = [];
  let cmp = 0;
  let sw = 0;
  let done = [];
  return {
    a,
    steps,
    push(o) {
      steps.push({ a: a.slice(), c: [], s: [], done: done.slice(), cmp, sw, ...o });
    },
    compare() { cmp++; },
    swap(i, j) { [a[i], a[j]] = [a[j], a[i]]; sw++; },
    write(i, v) { a[i] = v; sw++; },
    markDone(...idx) { idx.forEach((i) => { if (!done.includes(i)) done.push(i); }); },
    allDone() { done = a.map((_, i) => i); },
  };
}

export function bubbleSort(input) {
  const R = recorder(input);
  const { a } = R;
  const n = a.length;
  R.push({ l: 0, m: `Start Bubble Sort on ${n} elements.` });
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    R.push({ l: 1, m: `Pass ${i + 1}: bubble the largest unsorted element to index ${n - 1 - i}.` });
    for (let j = 0; j < n - 1 - i; j++) {
      R.compare();
      R.push({ l: 3, c: [j, j + 1], m: `Compare A[${j}] = ${a[j]} and A[${j + 1}] = ${a[j + 1]}.` });
      if (a[j] > a[j + 1]) {
        R.swap(j, j + 1);
        swapped = true;
        R.push({ l: 4, s: [j, j + 1], m: `${a[j + 1]} > ${a[j]}, so swap them.` });
      }
    }
    R.markDone(n - 1 - i);
    R.push({ l: 5, m: `End of pass ${i + 1}: ${a[n - 1 - i]} is now in its final place.` });
    if (!swapped) {
      R.allDone();
      R.push({ l: 6, m: 'No swaps in this pass, so the array is already sorted. Stop early.' });
      return R.steps;
    }
  }
  R.allDone();
  R.push({ l: 6, m: 'Array is sorted.' });
  return R.steps;
}

export function selectionSort(input) {
  const R = recorder(input);
  const { a } = R;
  const n = a.length;
  R.push({ l: 0, m: `Start Selection Sort on ${n} elements.` });
  for (let i = 0; i < n - 1; i++) {
    let min = i;
    R.push({ l: 2, p: min, m: `Pass ${i + 1}: assume A[${i}] = ${a[i]} is the minimum.` });
    for (let j = i + 1; j < n; j++) {
      R.compare();
      R.push({ l: 4, c: [j, min], p: min, m: `Compare A[${j}] = ${a[j]} with current min ${a[min]}.` });
      if (a[j] < a[min]) {
        min = j;
        R.push({ l: 4, p: min, m: `New minimum found: ${a[min]} at index ${min}.` });
      }
    }
    if (min !== i) {
      R.swap(i, min);
      R.push({ l: 5, s: [i, min], m: `Swap A[${i}] and A[${min}]: ${a[i]} moves to index ${i}.` });
    } else {
      R.push({ l: 5, m: `Minimum is already at index ${i}; no swap needed.` });
    }
    R.markDone(i);
  }
  R.allDone();
  R.push({ l: 6, m: 'Array is sorted.' });
  return R.steps;
}

export function insertionSort(input) {
  const R = recorder(input);
  const { a } = R;
  const n = a.length;
  R.markDone(0);
  R.push({ l: 0, m: 'Start Insertion Sort. The first element alone is a sorted part.' });
  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;
    R.push({ l: 2, p: i, m: `Pick key = ${key} (A[${i}]). Insert it into the sorted part A[0..${i - 1}].` });
    while (j >= 0) {
      R.compare();
      R.push({ l: 3, c: [j, j + 1], m: `Is A[${j}] = ${a[j]} > key ${key}?` });
      if (a[j] > key) {
        R.write(j + 1, a[j]);
        R.push({ l: 4, s: [j + 1], m: `Yes. Shift ${a[j]} one place right to index ${j + 1}.` });
        j--;
      } else break;
    }
    R.write(j + 1, key);
    for (let k = 0; k <= i; k++) R.markDone(k);
    R.push({ l: 5, s: [j + 1], m: `Place key ${key} at index ${j + 1}.` });
  }
  R.allDone();
  R.push({ l: 6, m: 'Array is sorted.' });
  return R.steps;
}

export function mergeSort(input) {
  const R = recorder(input);
  const { a } = R;
  R.push({ l: 0, m: `Start Merge Sort on ${a.length} elements.` });

  function merge(l, m, r) {
    const L = a.slice(l, m + 1);
    const Rt = a.slice(m + 1, r + 1);
    R.push({ l: 5, r: [l, r], m: `Merge sorted halves [${L.join(', ')}] and [${Rt.join(', ')}].` });
    let i = 0, j = 0, k = l;
    while (i < L.length && j < Rt.length) {
      R.compare();
      if (L[i] <= Rt[j]) {
        R.write(k, L[i]);
        R.push({ l: 6, r: [l, r], s: [k], m: `${L[i]} ≤ ${Rt[j]}: write ${L[i]} to A[${k}].` });
        i++;
      } else {
        R.write(k, Rt[j]);
        R.push({ l: 6, r: [l, r], s: [k], m: `${Rt[j]} < ${L[i]}: write ${Rt[j]} to A[${k}].` });
        j++;
      }
      k++;
    }
    while (i < L.length) { R.write(k, L[i]); R.push({ l: 7, r: [l, r], s: [k], m: `Copy leftover ${L[i]} to A[${k}].` }); i++; k++; }
    while (j < Rt.length) { R.write(k, Rt[j]); R.push({ l: 7, r: [l, r], s: [k], m: `Copy leftover ${Rt[j]} to A[${k}].` }); j++; k++; }
  }

  function sort(l, r) {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    R.push({ l: 2, r: [l, r], m: `Divide A[${l}..${r}] at mid = ${m}.` });
    sort(l, m);
    sort(m + 1, r);
    merge(l, m, r);
  }
  sort(0, a.length - 1);
  R.allDone();
  R.push({ l: 8, m: 'Array is sorted.' });
  return R.steps;
}

export function quickSort(input) {
  const R = recorder(input);
  const { a } = R;
  R.push({ l: 0, m: `Start Quick Sort (Lomuto partition) on ${a.length} elements.` });

  function partition(lo, hi) {
    const pivot = a[hi];
    let i = lo - 1;
    R.push({ l: 2, r: [lo, hi], p: hi, m: `Pivot = A[${hi}] = ${pivot}. i = ${i}.` });
    for (let j = lo; j < hi; j++) {
      R.compare();
      R.push({ l: 4, r: [lo, hi], p: hi, c: [j], m: `Is A[${j}] = ${a[j]} ≤ pivot ${pivot}?` });
      if (a[j] <= pivot) {
        i++;
        R.swap(i, j);
        R.push({ l: 4, r: [lo, hi], p: hi, s: [i, j], m: `Yes. i = ${i}; swap A[${i}] and A[${j}].` });
      }
    }
    R.swap(i + 1, hi);
    R.markDone(i + 1);
    R.push({ l: 5, r: [lo, hi], s: [i + 1, hi], m: `Place pivot ${pivot} at index ${i + 1}. It is now in its final position.` });
    return i + 1;
  }

  function sort(lo, hi) {
    if (lo < hi) {
      const p = partition(lo, hi);
      R.push({ l: 6, m: `Recurse on left A[${lo}..${p - 1}] and right A[${p + 1}..${hi}].` });
      sort(lo, p - 1);
      sort(p + 1, hi);
    } else if (lo === hi) {
      R.markDone(lo);
    }
  }
  sort(0, a.length - 1);
  R.allDone();
  R.push({ l: 7, m: 'Array is sorted.' });
  return R.steps;
}

export function heapSort(input) {
  const R = recorder(input);
  const { a } = R;
  const n = a.length;
  R.push({ l: 0, m: `Start Heap Sort on ${n} elements.` });

  function heapify(size, i) {
    let largest = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;
    const kids = [l, r].filter((k) => k < size);
    if (!kids.length) return;
    kids.forEach((k) => {
      R.compare();
      if (a[k] > a[largest]) largest = k;
    });
    R.push({ l: 5, c: [i, ...kids], r: [0, size - 1], m: `Heapify at ${i}: largest of ${[i, ...kids].map((k) => a[k]).join(', ')} is ${a[largest]}.` });
    if (largest !== i) {
      R.swap(i, largest);
      R.push({ l: 6, s: [i, largest], r: [0, size - 1], m: `Swap A[${i}] and A[${largest}], then heapify index ${largest}.` });
      heapify(size, largest);
    }
  }

  R.push({ l: 1, m: 'Phase 1: build a max-heap from the bottom up.' });
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
  R.push({ l: 2, m: `Max-heap built. The largest element ${a[0]} is at the root A[0].` });
  for (let i = n - 1; i > 0; i--) {
    R.swap(0, i);
    R.markDone(i);
    R.push({ l: 3, s: [0, i], m: `Move root ${a[i]} to index ${i}. Heap size becomes ${i}.` });
    heapify(i, 0);
  }
  R.allDone();
  R.push({ l: 7, m: 'Array is sorted.' });
  return R.steps;
}

export const SORTERS = {
  bubble: bubbleSort,
  selection: selectionSort,
  insertion: insertionSort,
  merge: mergeSort,
  quick: quickSort,
  heap: heapSort,
};
