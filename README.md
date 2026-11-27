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

## Folder map

```
Virtual-DSA-Laboratory/
├── index.html                 ← HTML entry point
├── package.json               ← dependencies and npm scripts
├── vite.config.js             ← Vite build config (relative base path for GitHub Pages)
├── public/
│   └── somaiya-logo.png       ← logo and favicon
├── src/
│   ├── config.js              ← college name, lab name and contact links
│   ├── styles.css             ← design tokens and styles (colours at the top)
│   ├── main.jsx, App.jsx      ← app entry and page selection
│   ├── router.js              ← hash-based routing (#/experiments/...)
│   ├── progress.js            ← saves quiz scores in localStorage
│   ├── components/            ← Header, Footer, step player, pseudocode panel
│   ├── pages/                 ← Home, Experiments, Experiment, About, Feedback
│   ├── simulators/            ← visual simulators (bars, stack, queue, list, tree, hash table, graph)
│   ├── dsa/                   ← framework-free data structure & algorithm implementations
│   └── data/                  ← experiment content: aim, theory, code, quiz
├── tests/dsa.test.js          ← unit tests for every algorithm
└── .github/workflows/deploy.yml  ← test, build and deploy to GitHub Pages
```

---

<<<<<<< HEAD
## Run locally

Requires **Node.js 18+** (LTS).

```bash
git clone https://github.com/chandana-galgali/Virtual-DSA-Laboratory.git
cd Virtual-DSA-Laboratory
npm install
npm run dev        # opens on http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | start the development server |
| `npm test` | run the algorithm unit tests |
| `npm run build` | build the production site into `dist/` |

---

## Deployment

Every push to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies, runs the tests, builds the site with Vite and publishes it to GitHub Pages (repository **Settings → Pages → Source: GitHub Actions**). Because `vite.config.js` uses a relative base path, the built `dist/` folder can also be served from any static host.

---

## Customisation

| To change… | Edit |
|---|---|
| College / lab name, email, GitHub, LinkedIn | `src/config.js` |
| Colours (Somaiya red is `--brand: #b7212f`) | top of `src/styles.css` |
| Logo / favicon | `public/somaiya-logo.png` (keep the same file name) |
| Theory, code, quiz text of an experiment | `src/data/searchSort.js`, `src/data/linear.js`, `src/data/nonlinear.js` |
| Algorithm logic | `src/dsa/*.js` (then run `npm test`) |

---

=======
>>>>>>> 9f0b58d223cdc6d9784a0f84a2c3036a53b5faf2
## How the code is organised

* **`src/dsa/`** holds pure, framework-free implementations of every data structure and algorithm. Each operation records a list of **frames** (a snapshot of the data plus a message and the pseudocode line number).
* **`src/components/StepPlayer.jsx`** is a reusable React hook (`useStepPlayer`) that plays those frames like a video: play, pause, step, seek and speed.
* **`src/simulators/`** are React components that draw one frame (bars, stack boxes, queue cells, linked nodes, SVG tree, SVG graph).
* Because logic and drawing are separate, the algorithms are unit-tested in `tests/dsa.test.js` and checked on every deploy.
* Routing uses URL hashes (`#/experiments/quick-sort?tab=simulation`), so the site works on GitHub Pages with no server setup.

The Somaiya Vidyavihar University logo belongs to the university and is used here only to identify this college lab project.
