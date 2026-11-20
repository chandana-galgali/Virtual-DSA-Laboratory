/* Experiment content: Searching & Sorting */

const sortRefs = [
  'Thomas H. Cormen et al., Introduction to Algorithms, 4th ed., MIT Press — Ch. 2, 6, 7.',
  'Seymour Lipschutz, Data Structures with C (Schaum’s Outlines), McGraw Hill — Ch. 9.',
  'Reema Thareja, Data Structures Using C, 2nd ed., Oxford University Press — Ch. 14.',
];

export const searchSort = [
  {
    id: 'linear-search',
    title: 'Linear Search',
    cat: 'Searching',
    level: 'Beginner',
    sim: { type: 'array', algo: 'linear' },
    aim: 'To understand and simulate Linear (Sequential) Search, and to find the number of comparisons needed to locate a key in an unsorted array.',
    theory: `
<p><b>Linear search</b> checks every element of the array one by one, starting from index 0, until it finds the key or reaches the end. It works on <b>any</b> array, sorted or not.</p>
<h4>How it works</h4>
<ol><li>Start at the first element.</li><li>Compare it with the key. If they match, return its index.</li><li>Otherwise move to the next element.</li><li>If the end is reached, the key is not present (return −1).</li></ol>
<h4>When to use it</h4>
<ul><li>Small or unsorted data.</li><li>Data stored in a linked list, where jumping to the middle is not possible.</li></ul>
<div class="note">Example: searching 7 in [4, 9, 7, 1] needs 3 comparisons. Searching 5 needs 4 comparisons and fails.</div>`,
    complexity: [['Best case', 'O(1) — key is the first element'], ['Average case', 'O(n)'], ['Worst case', 'O(n) — key is last or absent'], ['Space', 'O(1)']],
    pseudo: ['LinearSearch(A, n, key):', '  for i ← 0 to n-1:', '    if A[i] = key:', '      return i', '  return -1  // not found'],
    procedure: ['Enter numbers separated by commas, or click Random.', 'Type the key you want to find in the Key box.', 'Press Play to watch the search, or use Next/Previous to go one step at a time.', 'Watch the highlighted line in the pseudocode and the comparison counter.', 'Try a key that is not in the array and count the comparisons.'],
    code: {
      C: `#include <stdio.h>

int linearSearch(int a[], int n, int key) {
    for (int i = 0; i < n; i++)
        if (a[i] == key)
            return i;          /* found */
    return -1;                 /* not found */
}

int main(void) {
    int a[] = {42, 17, 8, 93, 25, 61};
    int n = sizeof(a) / sizeof(a[0]), key;
    printf("Enter key: ");
    scanf("%d", &key);
    int pos = linearSearch(a, n, key);
    if (pos != -1) printf("%d found at index %d\\n", key, pos);
    else printf("%d not found\\n", key);
    return 0;
}`,
      Python: `def linear_search(a, key):
    for i, value in enumerate(a):
        if value == key:
            return i       # found
    return -1              # not found


a = [42, 17, 8, 93, 25, 61]
key = int(input("Enter key: "))
pos = linear_search(a, key)
print(f"{key} found at index {pos}" if pos != -1 else f"{key} not found")`,
    },
    quiz: [
      { q: 'What is the worst-case time complexity of linear search?', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], a: 2, e: 'In the worst case every one of the n elements is checked.' },
      { q: 'Does linear search need a sorted array?', o: ['Yes, always', 'No', 'Only for integers', 'Only if n > 100'], a: 1, e: 'Linear search compares elements one by one, so order does not matter.' },
      { q: 'How many comparisons to find 25 in [42, 17, 8, 93, 25, 61]?', o: ['2', '4', '5', '6'], a: 2, e: '25 is at index 4, so 5 comparisons are made (indices 0 to 4).' },
      { q: 'Best case of linear search happens when…', o: ['Key is the last element', 'Key is absent', 'Key is the first element', 'Array is sorted'], a: 2, e: 'The key matches on the very first comparison: O(1).' },
    ],
    refs: ['Reema Thareja, Data Structures Using C, Oxford University Press — Ch. 14 (Searching).', 'Donald E. Knuth, The Art of Computer Programming, Vol. 3 — Sec. 6.1.'],
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    cat: 'Searching',
    level: 'Beginner',
    sim: { type: 'array', algo: 'binary' },
    aim: 'To simulate Binary Search on a sorted array and observe how the search space is halved at every step.',
    theory: `
<p><b>Binary search</b> works only on a <b>sorted</b> array. It compares the key with the middle element and throws away the half that cannot contain the key.</p>
<h4>How it works</h4>
<ol><li>Set <code>low = 0</code> and <code>high = n − 1</code>.</li><li>Find <code>mid = (low + high) / 2</code>.</li><li>If <code>A[mid] = key</code>, the search is done.</li><li>If <code>A[mid] &lt; key</code>, search the right half: <code>low = mid + 1</code>.</li><li>Else search the left half: <code>high = mid − 1</code>.</li><li>Stop when <code>low &gt; high</code> (not found).</li></ol>
<div class="note">An array of 1,000,000 elements needs at most about 20 comparisons, because 2<sup>20</sup> ≈ 10<sup>6</sup>.</div>`,
    complexity: [['Best case', 'O(1) — key is at mid'], ['Average case', 'O(log n)'], ['Worst case', 'O(log n)'], ['Space', 'O(1) iterative, O(log n) recursive']],
    pseudo: ['BinarySearch(A, n, key):', '  low ← 0, high ← n-1', '  while low ≤ high:', '    mid ← (low + high) / 2', '    if A[mid] = key: return mid', '    else if A[mid] < key: low ← mid + 1', '    else: high ← mid - 1', '  return -1  // not found'],
    procedure: ['Enter numbers or click Random. The simulator sorts them for you.', 'Type the key to search.', 'Press Play or step through manually.', 'Notice the faded bars: that half has been discarded.', 'Compare the number of comparisons with Linear Search on the same data.'],
    code: {
      C: `#include <stdio.h>

int binarySearch(int a[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;   /* avoids overflow */
        if (a[mid] == key) return mid;
        else if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main(void) {
    int a[] = {5, 12, 19, 27, 34, 46, 58, 71};   /* must be sorted */
    int n = sizeof(a) / sizeof(a[0]), key;
    printf("Enter key: ");
    scanf("%d", &key);
    int pos = binarySearch(a, n, key);
    if (pos != -1) printf("%d found at index %d\\n", key, pos);
    else printf("%d not found\\n", key);
    return 0;
}`,
      Python: `def binary_search(a, key):
    low, high = 0, len(a) - 1
    while low <= high:
        mid = (low + high) // 2
        if a[mid] == key:
            return mid
        elif a[mid] < key:
            low = mid + 1
        else:
            high = mid - 1
    return -1


a = [5, 12, 19, 27, 34, 46, 58, 71]      # must be sorted
key = int(input("Enter key: "))
pos = binary_search(a, key)
print(f"{key} found at index {pos}" if pos != -1 else f"{key} not found")`,
    },
    quiz: [
      { q: 'Binary search requires the array to be…', o: ['Unsorted', 'Sorted', 'Of even length', 'Stored in a linked list'], a: 1, e: 'Discarding half the array only works if the elements are in order.' },
      { q: 'Worst-case time complexity of binary search?', o: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], a: 1, e: 'The search space halves each step, giving about log₂ n steps.' },
      { q: 'If A[mid] < key, what happens next?', o: ['high = mid − 1', 'low = mid + 1', 'mid = mid + 1', 'Search stops'], a: 1, e: 'The key must be in the right half, so low moves past mid.' },
      { q: 'Maximum comparisons for 1024 sorted elements?', o: ['10', '11', '512', '1024'], a: 1, e: '⌊log₂ 1024⌋ + 1 = 11 comparisons in the worst case.' },
    ],
    refs: ['Thomas H. Cormen et al., Introduction to Algorithms, MIT Press — Exercise 2.3-5.', 'Reema Thareja, Data Structures Using C, Oxford University Press — Ch. 14.'],
  },
  {
    id: 'bubble-sort',
    title: 'Bubble Sort',
    cat: 'Sorting',
    level: 'Beginner',
    sim: { type: 'array', algo: 'bubble' },
    aim: 'To simulate Bubble Sort, count comparisons and swaps, and see how the largest element “bubbles up” to the end in every pass.',
    theory: `
<p><b>Bubble sort</b> repeatedly compares <b>adjacent</b> elements and swaps them if they are in the wrong order. After each pass, the largest unsorted element reaches its correct position at the end.</p>
<h4>Key points</h4>
<ul><li>After pass <i>i</i>, the last <i>i</i> elements are sorted.</li><li>If a full pass makes <b>no swaps</b>, the array is already sorted and we can stop early. This makes the best case O(n).</li><li>It is <b>stable</b> (equal elements keep their order) and <b>in-place</b>.</li></ul>
<div class="note">Example: [5, 1, 4, 2, 8] → after pass 1: [1, 4, 2, 5, 8]. 8 was already the largest, and 5 settles before it.</div>`,
    complexity: [['Best case', 'O(n) — already sorted, one pass'], ['Average case', 'O(n²)'], ['Worst case', 'O(n²) — reverse sorted'], ['Space', 'O(1)'], ['Stable', 'Yes']],
    pseudo: ['BubbleSort(A, n):', '  for i ← 0 to n-2:', '    for j ← 0 to n-i-2:', '      if A[j] > A[j+1]:', '        swap(A[j], A[j+1])', '    if no swap happened in this pass: break', '  return A  // sorted'],
    procedure: ['Enter numbers separated by commas, or press Random.', 'Press Play. Yellow bars are being compared, red bars are being swapped.', 'Green bars have reached their final position.', 'Use the speed slider, or Next/Previous to study each step.', 'Try a sorted and a reverse-sorted array and compare the counters.'],
    code: {
      C: `#include <stdio.h>

void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - i - 1; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break;          /* already sorted */
    }
}

int main(void) {
    int a[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(a) / sizeof(a[0]);
    bubbleSort(a, n);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
      Python: `def bubble_sort(a):
    n = len(a)
    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:      # already sorted
            break
    return a


print(bubble_sort([64, 34, 25, 12, 22, 11, 90]))`,
    },
    quiz: [
      { q: 'Worst-case time complexity of bubble sort?', o: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], a: 2, e: 'Two nested loops over n elements give O(n²).' },
      { q: 'With the “swapped” flag, the best case becomes…', o: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'], a: 1, e: 'One pass with no swaps proves the array is sorted.' },
      { q: 'After the first pass, which element is guaranteed to be in place?', o: ['Smallest', 'Largest', 'Middle', 'None'], a: 1, e: 'The largest element bubbles to the last index in pass 1.' },
      { q: 'Is bubble sort stable?', o: ['Yes', 'No'], a: 0, e: 'It only swaps when A[j] > A[j+1], so equal elements never cross.' },
    ],
    refs: sortRefs,
  },
  {
    id: 'selection-sort',
    title: 'Selection Sort',
    cat: 'Sorting',
    level: 'Beginner',
    sim: { type: 'array', algo: 'selection' },
    aim: 'To simulate Selection Sort and observe how the minimum of the unsorted part is selected and placed at the front in each pass.',
    theory: `
<p><b>Selection sort</b> divides the array into a sorted part (left) and an unsorted part (right). In each pass it <b>selects the minimum</b> of the unsorted part and swaps it to the front of that part.</p>
<ul><li>It always makes about n²/2 comparisons, whatever the input.</li><li>It makes at most <b>n − 1 swaps</b>, which is useful when writing to memory is costly.</li><li>The basic version is <b>not stable</b>.</li></ul>
<div class="note">Example: [29, 10, 14, 37, 13] → pass 1 picks 10 → [10, 29, 14, 37, 13].</div>`,
    complexity: [['Best case', 'O(n²)'], ['Average case', 'O(n²)'], ['Worst case', 'O(n²)'], ['Swaps', 'O(n)'], ['Space', 'O(1)'], ['Stable', 'No']],
    pseudo: ['SelectionSort(A, n):', '  for i ← 0 to n-2:', '    min ← i', '    for j ← i+1 to n-1:', '      if A[j] < A[min]: min ← j', '    swap(A[i], A[min])', '  return A  // sorted'],
    procedure: ['Enter an array or press Random.', 'Press Play. The purple bar is the current minimum.', 'Yellow shows the element being compared with the minimum.', 'At the end of each pass the minimum is swapped to the front (green).', 'Note that comparisons stay the same even for sorted input.'],
    code: {
      C: `#include <stdio.h>

void selectionSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[min]) min = j;
        if (min != i) { int t = a[i]; a[i] = a[min]; a[min] = t; }
    }
}

int main(void) {
    int a[] = {29, 10, 14, 37, 13};
    int n = sizeof(a) / sizeof(a[0]);
    selectionSort(a, n);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
      Python: `def selection_sort(a):
    n = len(a)
    for i in range(n - 1):
        m = i
        for j in range(i + 1, n):
            if a[j] < a[m]:
                m = j
        a[i], a[m] = a[m], a[i]
    return a


print(selection_sort([29, 10, 14, 37, 13]))`,
    },
    quiz: [
      { q: 'Best-case complexity of selection sort?', o: ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'], a: 2, e: 'It always scans the whole unsorted part to find the minimum.' },
      { q: 'Maximum number of swaps for n elements?', o: ['n − 1', 'n²', 'n log n', 'n/2'], a: 0, e: 'At most one swap per pass, and there are n − 1 passes.' },
      { q: 'Is the standard selection sort stable?', o: ['Yes', 'No'], a: 1, e: 'A long-distance swap can move an element past an equal one.' },
      { q: 'After pass 1 on [29, 10, 14, 37, 13] the array is…', o: ['[10, 29, 14, 37, 13]', '[10, 13, 14, 29, 37]', '[29, 10, 14, 13, 37]', '[10, 14, 29, 37, 13]'], a: 0, e: 'Minimum 10 is swapped with 29 at index 0.' },
    ],
    refs: sortRefs,
  },
  {
    id: 'insertion-sort',
    title: 'Insertion Sort',
    cat: 'Sorting',
    level: 'Beginner',
    sim: { type: 'array', algo: 'insertion' },
    aim: 'To simulate Insertion Sort and understand how each new element is inserted into its correct place in the already-sorted part.',
    theory: `
<p><b>Insertion sort</b> works the way most people sort playing cards. The left part is kept sorted. Each new element (the <b>key</b>) is taken out, larger elements are shifted one place right, and the key is dropped into the gap.</p>
<ul><li>Very fast for <b>small</b> or <b>nearly sorted</b> arrays: O(n) best case.</li><li><b>Stable</b>, <b>in-place</b> and <b>online</b> (it can sort data as it arrives).</li><li>Used inside hybrid sorts such as Timsort for small pieces.</li></ul>`,
    complexity: [['Best case', 'O(n) — already sorted'], ['Average case', 'O(n²)'], ['Worst case', 'O(n²) — reverse sorted'], ['Space', 'O(1)'], ['Stable', 'Yes']],
    pseudo: ['InsertionSort(A, n):', '  for i ← 1 to n-1:', '    key ← A[i]; j ← i - 1', '    while j ≥ 0 and A[j] > key:', '      A[j+1] ← A[j]; j ← j - 1', '    A[j+1] ← key', '  return A  // sorted'],
    procedure: ['Enter an array or press Random.', 'Press Play. The purple bar is the key being inserted.', 'Red bars are elements being shifted right.', 'Green shows the sorted part growing from the left.', 'Try a nearly sorted array and watch how few steps it needs.'],
    code: {
      C: `#include <stdio.h>

void insertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i], j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];     /* shift right */
            j--;
        }
        a[j + 1] = key;
    }
}

int main(void) {
    int a[] = {12, 11, 13, 5, 6};
    int n = sizeof(a) / sizeof(a[0]);
    insertionSort(a, n);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
      Python: `def insertion_sort(a):
    for i in range(1, len(a)):
        key, j = a[i], i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]      # shift right
            j -= 1
        a[j + 1] = key
    return a


print(insertion_sort([12, 11, 13, 5, 6]))`,
    },
    quiz: [
      { q: 'Best-case complexity of insertion sort?', o: ['O(1)', 'O(n)', 'O(n log n)', 'O(n²)'], a: 1, e: 'If already sorted, the inner while loop never runs.' },
      { q: 'Insertion sort is best suited for…', o: ['Huge random data', 'Nearly sorted data', 'Linked lists only', 'Strings only'], a: 1, e: 'Few shifts are needed when elements are close to their place.' },
      { q: 'Is insertion sort stable?', o: ['Yes', 'No'], a: 0, e: 'The condition A[j] > key never moves an equal element past the key.' },
      { q: 'An algorithm that can sort data as it arrives is called…', o: ['Offline', 'Online', 'External', 'Parallel'], a: 1, e: 'Insertion sort is an online algorithm.' },
    ],
    refs: sortRefs,
  },
  {
    id: 'merge-sort',
    title: 'Merge Sort',
    cat: 'Sorting',
    level: 'Intermediate',
    sim: { type: 'array', algo: 'merge' },
    aim: 'To simulate Merge Sort and understand the Divide and Conquer approach: divide the array, sort each half recursively, and merge the sorted halves.',
    theory: `
<p><b>Merge sort</b> is a <b>divide and conquer</b> algorithm.</p>
<ol><li><b>Divide</b> the array into two halves at the middle.</li><li><b>Conquer</b>: sort each half recursively. An array of one element is already sorted.</li><li><b>Combine</b>: merge the two sorted halves into one sorted array.</li></ol>
<p>The recurrence is <code>T(n) = 2T(n/2) + O(n)</code>, which solves to <b>O(n log n)</b> in every case.</p>
<ul><li><b>Stable</b>, and predictable on any input.</li><li>Needs <b>O(n)</b> extra memory for merging.</li><li>Ideal for linked lists and external sorting of huge files.</li></ul>`,
    complexity: [['Best case', 'O(n log n)'], ['Average case', 'O(n log n)'], ['Worst case', 'O(n log n)'], ['Space', 'O(n)'], ['Stable', 'Yes']],
    pseudo: ['MergeSort(A, l, r):', '  if l < r:', '    m ← (l + r) / 2', '    MergeSort(A, l, m)', '    MergeSort(A, m+1, r)', '    Merge(A, l, m, r):  copy halves into L and R', '      pick smaller of L[i], R[j] → A[k]', '      copy leftovers of L or R', '  return A  // sorted'],
    procedure: ['Enter an array or press Random.', 'Press Play. The shaded band shows the part being divided or merged.', 'Red bars show values being written back during a merge.', 'Read the message box: it lists the two halves being merged.', 'Compare the comparison count with Bubble Sort on the same data.'],
    code: {
      C: `#include <stdio.h>

void merge(int a[], int l, int m, int r) {
    int n1 = m - l + 1, n2 = r - m;
    int L[n1], R[n2];
    for (int i = 0; i < n1; i++) L[i] = a[l + i];
    for (int j = 0; j < n2; j++) R[j] = a[m + 1 + j];
    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2) a[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    while (i < n1) a[k++] = L[i++];
    while (j < n2) a[k++] = R[j++];
}

void mergeSort(int a[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(a, l, m);
        mergeSort(a, m + 1, r);
        merge(a, l, m, r);
    }
}

int main(void) {
    int a[] = {38, 27, 43, 3, 9, 82, 10};
    int n = sizeof(a) / sizeof(a[0]);
    mergeSort(a, 0, n - 1);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
      Python: `def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    merged, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    return merged + left[i:] + right[j:]


print(merge_sort([38, 27, 43, 3, 9, 82, 10]))`,
    },
    quiz: [
      { q: 'Merge sort follows which design technique?', o: ['Greedy', 'Divide and conquer', 'Dynamic programming', 'Backtracking'], a: 1, e: 'It divides, solves halves recursively, and combines.' },
      { q: 'Worst-case complexity of merge sort?', o: ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'], a: 1, e: 'T(n) = 2T(n/2) + n gives O(n log n) for every input.' },
      { q: 'Extra space used by array merge sort?', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], a: 2, e: 'Temporary arrays L and R hold up to n elements.' },
      { q: 'Is merge sort stable?', o: ['Yes', 'No'], a: 0, e: 'Using L[i] ≤ R[j] keeps equal elements in their original order.' },
    ],
    refs: sortRefs,
  },
  {
    id: 'quick-sort',
    title: 'Quick Sort',
    cat: 'Sorting',
    level: 'Intermediate',
    sim: { type: 'array', algo: 'quick' },
    aim: 'To simulate Quick Sort using the Lomuto partition scheme and understand how choosing a pivot divides the array.',
    theory: `
<p><b>Quick sort</b> picks a <b>pivot</b> and <b>partitions</b> the array so that smaller elements are on its left and larger ones on its right. The pivot is then in its final position, and both sides are sorted recursively.</p>
<h4>Lomuto partition</h4>
<ol><li>Pivot = last element. Pointer <code>i = low − 1</code>.</li><li>For each <code>j</code> from low to high − 1: if <code>A[j] ≤ pivot</code>, increase i and swap A[i] with A[j].</li><li>Finally swap A[i + 1] with the pivot.</li></ol>
<ul><li>Average O(n log n), and very fast in practice.</li><li>Worst case O(n²) when the pivot is always the smallest or largest (e.g. already sorted input with last-element pivot).</li><li>In-place, but <b>not stable</b>.</li></ul>`,
    complexity: [['Best case', 'O(n log n)'], ['Average case', 'O(n log n)'], ['Worst case', 'O(n²) — bad pivots'], ['Space', 'O(log n) recursion'], ['Stable', 'No']],
    pseudo: ['QuickSort(A, low, high):', '  if low < high:', '    pivot ← A[high]; i ← low - 1', '    for j ← low to high-1:', '      if A[j] ≤ pivot: i ← i+1; swap(A[i], A[j])', '    swap(A[i+1], A[high]); p ← i+1', '    QuickSort(A, low, p-1); QuickSort(A, p+1, high)', '  return A  // sorted'],
    procedure: ['Enter an array or press Random.', 'Press Play. The purple bar is the pivot, and the shaded band is the current partition.', 'Watch elements ≤ pivot being swapped to the left.', 'Green bars are pivots that reached their final place.', 'Try an already sorted array to see the worst case.'],
    code: {
      C: `#include <stdio.h>

void swap(int *x, int *y) { int t = *x; *x = *y; *y = t; }

int partition(int a[], int low, int high) {
    int pivot = a[high], i = low - 1;
    for (int j = low; j < high; j++)
        if (a[j] <= pivot) swap(&a[++i], &a[j]);
    swap(&a[i + 1], &a[high]);
    return i + 1;
}

void quickSort(int a[], int low, int high) {
    if (low < high) {
        int p = partition(a, low, high);
        quickSort(a, low, p - 1);
        quickSort(a, p + 1, high);
    }
}

int main(void) {
    int a[] = {10, 80, 30, 90, 40, 50, 70};
    int n = sizeof(a) / sizeof(a[0]);
    quickSort(a, 0, n - 1);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
      Python: `def partition(a, low, high):
    pivot, i = a[high], low - 1
    for j in range(low, high):
        if a[j] <= pivot:
            i += 1
            a[i], a[j] = a[j], a[i]
    a[i + 1], a[high] = a[high], a[i + 1]
    return i + 1


def quick_sort(a, low=0, high=None):
    if high is None:
        high = len(a) - 1
    if low < high:
        p = partition(a, low, high)
        quick_sort(a, low, p - 1)
        quick_sort(a, p + 1, high)
    return a


print(quick_sort([10, 80, 30, 90, 40, 50, 70]))`,
    },
    quiz: [
      { q: 'Worst case of quick sort occurs when…', o: ['Pivot is the median', 'Pivot is always the smallest or largest', 'Array has duplicates', 'n is even'], a: 1, e: 'Partitions become sizes n−1 and 0, giving O(n²).' },
      { q: 'After partition, the pivot is…', o: ['At index 0', 'In its final sorted position', 'At the end', 'Removed'], a: 1, e: 'All smaller elements are left of it and larger ones right of it.' },
      { q: 'Average-case complexity of quick sort?', o: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], a: 1, e: 'Balanced partitions on average give O(n log n).' },
      { q: 'Is quick sort stable?', o: ['Yes', 'No'], a: 1, e: 'Partition swaps can reorder equal elements.' },
    ],
    refs: sortRefs,
  },
  {
    id: 'heap-sort',
    title: 'Heap Sort',
    cat: 'Sorting',
    level: 'Intermediate',
    sim: { type: 'array', algo: 'heap' },
    aim: 'To simulate Heap Sort: build a max-heap from an array and repeatedly move the maximum to the end.',
    theory: `
<p>A <b>max-heap</b> is a complete binary tree where every parent is ≥ its children. Stored in an array, the children of index <code>i</code> are at <code>2i + 1</code> and <code>2i + 2</code>.</p>
<h4>Heap sort in two phases</h4>
<ol><li><b>Build heap</b>: call <code>heapify</code> on every non-leaf node from <code>n/2 − 1</code> down to 0. This takes O(n).</li><li><b>Sort</b>: swap the root (maximum) with the last element, shrink the heap by one, and heapify the root again. Repeat.</li></ol>
<ul><li>O(n log n) in every case, with O(1) extra space.</li><li><b>Not stable</b>.</li></ul>`,
    complexity: [['Best case', 'O(n log n)'], ['Average case', 'O(n log n)'], ['Worst case', 'O(n log n)'], ['Build heap', 'O(n)'], ['Space', 'O(1)'], ['Stable', 'No']],
    pseudo: ['HeapSort(A, n):', '  for i ← n/2 - 1 down to 0: Heapify(A, n, i)', '  for i ← n-1 down to 1:', '    swap(A[0], A[i]); Heapify(A, i, 0)', 'Heapify(A, size, i):', '  largest ← index of max(A[i], A[2i+1], A[2i+2])', '  if largest ≠ i: swap(A[i], A[largest]); Heapify(A, size, largest)', '  return A  // sorted'],
    procedure: ['Enter an array or press Random.', 'Press Play. First watch the max-heap being built.', 'Yellow bars are a parent and its children being compared.', 'Each time the root moves to the end, it turns green.', 'The shaded band shows the part of the array that is still a heap.'],
    code: {
      C: `#include <stdio.h>

void swap(int *x, int *y) { int t = *x; *x = *y; *y = t; }

void heapify(int a[], int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        swap(&a[i], &a[largest]);
        heapify(a, n, largest);
    }
}

void heapSort(int a[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) heapify(a, n, i);
    for (int i = n - 1; i > 0; i--) {
        swap(&a[0], &a[i]);
        heapify(a, i, 0);
    }
}

int main(void) {
    int a[] = {12, 11, 13, 5, 6, 7};
    int n = sizeof(a) / sizeof(a[0]);
    heapSort(a, n);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
    return 0;
}`,
      Python: `def heapify(a, n, i):
    largest, l, r = i, 2 * i + 1, 2 * i + 2
    if l < n and a[l] > a[largest]:
        largest = l
    if r < n and a[r] > a[largest]:
        largest = r
    if largest != i:
        a[i], a[largest] = a[largest], a[i]
        heapify(a, n, largest)


def heap_sort(a):
    n = len(a)
    for i in range(n // 2 - 1, -1, -1):
        heapify(a, n, i)
    for i in range(n - 1, 0, -1):
        a[0], a[i] = a[i], a[0]
        heapify(a, i, 0)
    return a


print(heap_sort([12, 11, 13, 5, 6, 7]))`,
    },
    quiz: [
      { q: 'In a 0-indexed array heap, the left child of i is at…', o: ['2i', '2i + 1', 'i / 2', 'i + 1'], a: 1, e: 'Left child = 2i + 1, right child = 2i + 2.' },
      { q: 'Time to build a heap from n elements (bottom-up)?', o: ['O(n)', 'O(n log n)', 'O(log n)', 'O(n²)'], a: 0, e: 'Most nodes are near the bottom and need little work, so the sum is O(n).' },
      { q: 'Where is the maximum element in a max-heap?', o: ['Last index', 'Root (index 0)', 'Any leaf', 'Middle'], a: 1, e: 'Every parent ≥ its children, so the root is the largest.' },
      { q: 'Extra space needed by heap sort?', o: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], a: 0, e: 'It sorts in place inside the array.' },
    ],
    refs: sortRefs,
  },
];
