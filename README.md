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

## STEP-BY-STEP: put the site online (free, GitHub Pages)

Your portfolio already links to **https://chandana-galgali.github.io/Virtual-DSA-Laboratory/**.
So the GitHub repository name must be exactly **`Virtual-DSA-Laboratory`**.

### Step 1 – Unzip
1. Right-click the downloaded `Virtual-DSA-Laboratory.zip` → **Extract All…**
2. Put the folder somewhere easy, for example `C:\Users\Admin\Downloads\Projects\Virtual-DSA-Laboratory`
3. Open it. You should see `index.html`, `package.json`, `src`, `public` directly inside (not another folder inside a folder).

### Step 2 – Create the repository on GitHub
1. Go to https://github.com and sign in as **chandana-galgali**.
2. Click **+** (top right) → **New repository**.
3. Repository name: `Virtual-DSA-Laboratory` (same spelling and capitals).
4. Choose **Public**. Do **not** tick “Add a README”.
5. Click **Create repository**.

> If a repository with this name already exists: open it → **Settings** → rename it to `Virtual-DSA-Laboratory-old` → then do Step 2 again.

### Step 3 – Upload the code (using Git, which you already have)
1. Open the `Virtual-DSA-Laboratory` folder in File Explorer.
2. Click the address bar, type `cmd`, press **Enter**. A black window opens inside this folder.
3. Copy-paste these lines one by one, pressing Enter after each:

```
git init
git add .
git commit -m "Virtual DSA Laboratory - KJSCE"
git branch -M main
git remote add origin https://github.com/chandana-galgali/Virtual-DSA-Laboratory.git
git push -u origin main
```

(If it asks you to sign in, sign in with your GitHub account in the window that pops up.)

### Step 4 – Turn on GitHub Pages
1. On the repository page click **Settings** (top bar).
2. In the left menu click **Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.

### Step 5 – Wait for the green tick
1. Click the **Actions** tab of the repository.
2. You will see **Deploy to GitHub Pages** running (yellow dot). Wait 1–3 minutes until it turns into a **green tick**.
3. If it shows a **red cross** (this happens if it ran before Step 4): click it → **Re-run all jobs**.

### Step 6 – Open your demo link
**https://chandana-galgali.github.io/Virtual-DSA-Laboratory/**

Put this link on your resume next to the Virtual DSA Laboratory line. Your portfolio already points to it.

**Updating later:** change any file, then in the same black window run:
```
git add .
git commit -m "update"
git push
```
GitHub rebuilds the site automatically in about 2 minutes.

---

## (Optional) Run it on your own computer first

1. Install **Node.js LTS** from https://nodejs.org (click the big green LTS button, then Next → Next → Finish).
2. Open the project folder → type `cmd` in the address bar → Enter.
3. Run:
   ```
   npm install
   npm run dev
   ```
4. Open the link it prints (usually http://localhost:5173) in Chrome.
5. Press `Ctrl + C` in the black window to stop.

Other commands: `npm test` checks every algorithm; `npm run build` makes the final website in a `dist` folder.

---

## Plan B: Netlify (no Git needed)

Use the second download, **`Virtual-DSA-Laboratory-ready-site.zip`** (already built):
1. Unzip it.
2. Go to https://app.netlify.com/drop and sign in (free).
3. Drag the unzipped folder onto the page.
4. You get a link like `https://something.netlify.app`. In **Site configuration → Change site name** you can rename it to e.g. `kjsce-virtual-dsa-lab`.

---

## How to change things

| I want to change… | Edit this file |
|---|---|
| College / lab name, email, GitHub, LinkedIn | `src/config.js` |
| Colours (Somaiya red is `--brand: #b7212f`) | top of `src/styles.css` |
| Logo / tab icon | replace `public/somaiya-logo.png` (keep the same name) |
| Theory, code, quiz text of an experiment | `src/data/searchSort.js`, `src/data/linear.js`, `src/data/nonlinear.js` |
| Algorithm logic | `src/dsa/*.js` (then run `npm test`) |

---

## How the code is organised (good to explain in interviews)

* **`src/dsa/`** holds pure, framework-free implementations of every data structure and algorithm. Each operation records a list of **frames** (a snapshot of the data plus a message and the pseudocode line number).
* **`src/components/StepPlayer.jsx`** is a reusable React hook (`useStepPlayer`) that plays those frames like a video: play, pause, step, seek and speed.
* **`src/simulators/`** are React components that draw one frame (bars, stack boxes, queue cells, linked nodes, SVG tree, SVG graph).
* Because logic and drawing are separate, the algorithms are unit-tested in `tests/dsa.test.js` and checked on every deploy.
* Routing uses URL hashes (`#/experiments/quick-sort?tab=simulation`), so the site works on GitHub Pages with no server setup.

The Somaiya Vidyavihar University logo belongs to the university and is used here only to identify this college lab project.
