# Virtual DSA Laboratory

**K J Somaiya College of Engineering, Somaiya Vidyavihar University · Department of Information Technology**

An interactive virtual lab where second-year B.Tech students simulate core Data Structures and Algorithms step by step.
Built with **React.js**, JavaScript, HTML5, CSS3 and SVG.

**Live demo:** https://chandana-galgali.github.io/Virtual-DSA-Laboratory/

Designed and developed by **Chandana Galgali** ([portfolio](https://chandana-galgali.github.io/) · [GitHub](https://github.com/chandana-galgali) · [LinkedIn](https://linkedin.com/in/chandana-galgali))

---

## What is inside (18 experiments)

| # | Experiment | Topic |
|---|---|---|
| 1 | Linear Search | Searching |
| 2 | Binary Search | Searching |
| 3 | Bubble Sort | Sorting |
| 4 | Selection Sort | Sorting |
| 5 | Insertion Sort | Sorting |
| 6 | Merge Sort | Sorting |
| 7 | Quick Sort | Sorting |
| 8 | Heap Sort | Sorting |
| 9 | Stack using Array | Stacks & Queues |
| 10 | Infix to Postfix (and Postfix Evaluation) | Stacks & Queues |
| 11 | Circular Queue | Stacks & Queues |
| 12 | Singly Linked List (insert, delete, search, reverse) | Linked Lists |
| 13 | Binary Search Tree (insert, search, 3 delete cases, 4 traversals) | Trees |
| 14 | Hashing (linear probing, quadratic probing, chaining) | Hashing |
| 15 | Breadth First Search | Graphs |
| 16 | Depth First Search | Graphs |
| 17 | Dijkstra’s Shortest Path | Graphs |
| 18 | Kruskal’s Minimum Spanning Tree | Graphs |

Every experiment has 7 sections: **Aim, Theory, Procedure, Simulation, Code (C + Python), Quiz, References**.
Every simulation has Play / Pause / Previous / Next / Speed controls and highlights the pseudocode line being run.

---

## Folder map (what each folder is for)

```
Virtual-DSA-Laboratory/
├── index.html                 ← the single web page that loads the app
├── package.json               ← list of tools the project needs
├── vite.config.js             ← build settings (do not change)
├── public/
│   └── somaiya-logo.png       ← logo + browser tab icon
├── src/
│   ├── config.js              ← ★ college name, lab name, your links (edit here)
│   ├── styles.css             ← ★ all colours and design (colours are at the top)
│   ├── main.jsx, App.jsx      ← starts the app and picks the page to show
│   ├── router.js              ← page navigation (#/experiments/... links)
│   ├── progress.js            ← saves quiz scores in the browser
│   ├── components/            ← Header, Footer, Play/Pause player, Pseudocode box
│   ├── pages/                 ← Home, Experiments list, Experiment page, About, Feedback
│   ├── simulators/            ← the visual simulators (bars, stack, queue, list, tree, hash table, graph)
│   ├── dsa/                   ← ★ the actual data structures & algorithms (pure JavaScript)
│   └── data/                  ← ★ text of every experiment: aim, theory, code, quiz
├── tests/dsa.test.js          ← automatic checks that every algorithm is correct
└── .github/workflows/deploy.yml  ← tells GitHub how to build and publish the site
```

---

## How the code is organised

* **`src/dsa/`** holds pure, framework-free implementations of every data structure and algorithm. Each operation records a list of **frames** (a snapshot of the data plus a message and the pseudocode line number).
* **`src/components/StepPlayer.jsx`** is a reusable React hook (`useStepPlayer`) that plays those frames like a video: play, pause, step, seek and speed.
* **`src/simulators/`** are React components that draw one frame (bars, stack boxes, queue cells, linked nodes, SVG tree, SVG graph).
* Because logic and drawing are separate, the algorithms are unit-tested in `tests/dsa.test.js` and checked on every deploy.
* Routing uses URL hashes (`#/experiments/quick-sort?tab=simulation`), so the site works on GitHub Pages with no server setup.

The Somaiya Vidyavihar University logo belongs to the university and is used here only to identify this college lab project.
