/* Experiment content: Trees, Hashing, Graphs */

const graphRefs = [
  'Thomas H. Cormen et al., Introduction to Algorithms, 4th ed., MIT Press — Ch. 20–22.',
  'Reema Thareja, Data Structures Using C, Oxford University Press — Ch. 13 (Graphs).',
];

const graphCodeAdj = `/* Adjacency matrix of the sample graph (A..H = 0..7) */`;

export const nonlinear = [
  {
    id: 'binary-search-tree',
    title: 'Binary Search Tree',
    cat: 'Trees',
    level: 'Intermediate',
    sim: { type: 'bst' },
    aim: 'To implement a Binary Search Tree and simulate insertion, searching, deletion (all three cases) and the four traversals.',
    theory: `
<p>A <b>Binary Search Tree (BST)</b> is a binary tree where, for every node:</p>
<ul><li>all keys in the <b>left</b> subtree are <b>smaller</b>, and</li><li>all keys in the <b>right</b> subtree are <b>larger</b>.</li></ul>
<p>This rule lets us search by going left or right at each node, just like binary search.</p>
<h4>Deletion has three cases</h4>
<ol><li><b>Leaf</b>: just remove it.</li><li><b>One child</b>: connect the parent directly to that child.</li><li><b>Two children</b>: copy the <b>inorder successor</b> (smallest key in the right subtree) into the node, then delete the successor.</li></ol>
<h4>Traversals</h4>
<ul><li><b>Inorder</b> (Left, Root, Right) gives keys in <b>sorted order</b>.</li><li><b>Preorder</b> (Root, Left, Right) is used to copy a tree.</li><li><b>Postorder</b> (Left, Right, Root) is used to delete a tree.</li><li><b>Level order</b> visits level by level using a queue.</li></ul>`,
    complexity: [['Search / Insert / Delete (average)', 'O(log n)'], ['Search / Insert / Delete (worst, skewed tree)', 'O(n)'], ['Traversal', 'O(n)'], ['Space', 'O(n)']],
    pseudo: ['INSERT(root, key):', '  if root = NULL: return newNode(key)', '  if key = root.key: duplicate → ignore', '  if key < root.key: root.left ← INSERT(root.left, key)', '  else: root.right ← INSERT(root.right, key)', 'SEARCH(root, key):', '  if root = NULL: return NOT FOUND', '  if key = root.key: return root', '  if key < root.key: return SEARCH(root.left, key)', '  else: return SEARCH(root.right, key)', 'DELETE(root, key):', '  locate the node holding key', '  Case 1 (leaf): remove it', '  Case 2 (one child): replace node by its child', '  Case 3 (two children): s ← min(node.right)', '    node.key ← s.key', '    delete s from the right subtree', 'TRAVERSALS:', '  Inorder:   Left → Root → Right', '  Preorder:  Root → Left → Right', '  Postorder: Left → Right → Root', '  Level order: queue, level by level'],
    procedure: ['Start with the sample tree, or click Random Tree / Clear.', 'Type a key and click Insert. Watch the path compared at each node.', 'Use Search to find a key, and Delete to try a leaf, a node with one child and a node with two children.', 'Click a traversal button and read the output sequence.', 'Insert keys in sorted order (10, 20, 30, 40) to see a skewed tree.'],
    code: {
      C: `#include <stdio.h>
#include <stdlib.h>

struct Node { int key; struct Node *left, *right; };

struct Node *newNode(int k) {
    struct Node *n = malloc(sizeof *n);
    n->key = k; n->left = n->right = NULL;
    return n;
}
struct Node *insert(struct Node *r, int k) {
    if (!r) return newNode(k);
    if (k < r->key) r->left = insert(r->left, k);
    else if (k > r->key) r->right = insert(r->right, k);
    return r;
}
struct Node *search(struct Node *r, int k) {
    if (!r || r->key == k) return r;
    return k < r->key ? search(r->left, k) : search(r->right, k);
}
struct Node *minNode(struct Node *r) { while (r->left) r = r->left; return r; }
struct Node *delete(struct Node *r, int k) {
    if (!r) return r;
    if (k < r->key) r->left = delete(r->left, k);
    else if (k > r->key) r->right = delete(r->right, k);
    else {
        if (!r->left)  { struct Node *t = r->right; free(r); return t; }
        if (!r->right) { struct Node *t = r->left;  free(r); return t; }
        struct Node *s = minNode(r->right);
        r->key = s->key;
        r->right = delete(r->right, s->key);
    }
    return r;
}
void inorder(struct Node *r)  { if (r) { inorder(r->left); printf("%d ", r->key); inorder(r->right); } }
void preorder(struct Node *r) { if (r) { printf("%d ", r->key); preorder(r->left); preorder(r->right); } }
void postorder(struct Node *r){ if (r) { postorder(r->left); postorder(r->right); printf("%d ", r->key); } }

int main(void) {
    int keys[] = {50, 30, 70, 20, 40, 60, 80};
    struct Node *root = NULL;
    for (int i = 0; i < 7; i++) root = insert(root, keys[i]);
    printf("Inorder: "); inorder(root); printf("\\n");
    root = delete(root, 50);
    printf("After deleting 50: "); inorder(root); printf("\\n");
    printf("Search 60: %s\\n", search(root, 60) ? "found" : "not found");
    return 0;
}`,
      Python: `class Node:
    def __init__(self, key):
        self.key, self.left, self.right = key, None, None


def insert(r, k):
    if r is None:
        return Node(k)
    if k < r.key:
        r.left = insert(r.left, k)
    elif k > r.key:
        r.right = insert(r.right, k)
    return r


def delete(r, k):
    if r is None:
        return r
    if k < r.key:
        r.left = delete(r.left, k)
    elif k > r.key:
        r.right = delete(r.right, k)
    else:
        if r.left is None:
            return r.right
        if r.right is None:
            return r.left
        s = r.right
        while s.left:
            s = s.left
        r.key = s.key
        r.right = delete(r.right, s.key)
    return r


def inorder(r):
    return inorder(r.left) + [r.key] + inorder(r.right) if r else []


root = None
for k in (50, 30, 70, 20, 40, 60, 80):
    root = insert(root, k)
print("Inorder:", inorder(root))
root = delete(root, 50)
print("After deleting 50:", inorder(root))`,
    },
    quiz: [
      { q: 'Which traversal of a BST gives keys in sorted order?', o: ['Preorder', 'Inorder', 'Postorder', 'Level order'], a: 1, e: 'Left subtree < root < right subtree, so Left-Root-Right is ascending.' },
      { q: 'Worst-case search time in a BST with n nodes?', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], a: 2, e: 'A skewed tree (sorted inserts) behaves like a linked list.' },
      { q: 'When deleting a node with two children, we replace it with…', o: ['Its left child', 'The root', 'Its inorder successor', 'Any leaf'], a: 2, e: 'The smallest key of the right subtree keeps the BST property.' },
      { q: 'Level-order traversal uses which data structure?', o: ['Stack', 'Queue', 'Heap', 'Hash table'], a: 1, e: 'A queue processes nodes level by level.' },
    ],
    refs: ['Thomas H. Cormen et al., Introduction to Algorithms, MIT Press — Ch. 12.', 'Reema Thareja, Data Structures Using C, Oxford University Press — Ch. 10.'],
  },
  {
    id: 'hashing',
    title: 'Hashing & Collision Resolution',
    cat: 'Hashing',
    level: 'Intermediate',
    sim: { type: 'hash' },
    aim: 'To simulate a hash table using the division method, and compare collision resolution by Linear Probing, Quadratic Probing and Separate Chaining.',
    theory: `
<p><b>Hashing</b> stores a key at an index computed directly from the key, so search, insert and delete take <b>O(1)</b> on average.</p>
<p>The <b>division method</b> uses <code>h(k) = k mod m</code>, where <code>m</code> is the table size (a prime number usually works best).</p>
<p>A <b>collision</b> happens when two keys get the same index. Ways to resolve it:</p>
<ul><li><b>Linear probing</b>: try <code>(h(k) + i) mod m</code> for i = 1, 2, 3… Simple, but causes <b>primary clustering</b>.</li><li><b>Quadratic probing</b>: try <code>(h(k) + i²) mod m</code>. Reduces clustering, but may not reach every slot.</li><li><b>Separate chaining</b>: every slot keeps a linked list of keys that hash there.</li></ul>
<p>The <b>load factor</b> α = n / m tells how full the table is. Performance drops as α approaches 1 in open addressing.</p>
<div class="note">In open addressing, deleted slots are marked <b>DELETED</b> (not emptied) so that later searches keep probing past them.</div>`,
    complexity: [['Search / Insert / Delete (average)', 'O(1)'], ['Worst case (all keys collide)', 'O(n)'], ['Space', 'O(m + n)']],
    pseudo: ['INSERT(k):', '  i ← 0; idx ← h(k) = k mod m', '  [chaining] append k to list T[idx]', '  [open addressing] while T[idx] is occupied: i ← i+1; idx ← probe(k, i)', '  T[idx] ← k', '  if no free slot: table is full', 'SEARCH(k):', '  probe h(k), h(k,1), h(k,2)… until k or an empty slot', '  if T[idx] = k: return idx', '  return NOT FOUND', 'DELETE(k): find k, then remove it (chaining) or mark DELETED'],
    procedure: ['Choose a table size m and a collision method.', 'Insert keys one by one, for example 23, 43, 13, 27 with m = 10.', 'Watch the probe sequence when a collision occurs.', 'Search for a key and delete a key; notice the DELETED marker in open addressing.', 'Switch method (this resets the table) and insert the same keys to compare.'],
    code: {
      C: `#include <stdio.h>
#define M 10
#define EMPTY -1
#define DELETED -2

int table[M];

int hash(int k) { return k % M; }

void insert(int k) {
    for (int i = 0; i < M; i++) {
        int idx = (hash(k) + i) % M;          /* linear probing */
        if (table[idx] == EMPTY || table[idx] == DELETED) {
            table[idx] = k;
            printf("%d stored at %d\\n", k, idx);
            return;
        }
    }
    printf("Table full\\n");
}

int search(int k) {
    for (int i = 0; i < M; i++) {
        int idx = (hash(k) + i) % M;
        if (table[idx] == EMPTY) return -1;
        if (table[idx] == k) return idx;
    }
    return -1;
}

void delete(int k) {
    int idx = search(k);
    if (idx != -1) table[idx] = DELETED;
}

int main(void) {
    for (int i = 0; i < M; i++) table[i] = EMPTY;
    int keys[] = {23, 43, 13, 27};
    for (int i = 0; i < 4; i++) insert(keys[i]);
    printf("Search 13 -> index %d\\n", search(13));
    return 0;
}`,
      Python: `class HashTable:
    """Separate chaining with the division method."""
    def __init__(self, m=10):
        self.m = m
        self.table = [[] for _ in range(m)]

    def h(self, k):
        return k % self.m

    def insert(self, k):
        chain = self.table[self.h(k)]
        if k not in chain:
            chain.append(k)

    def search(self, k):
        return k in self.table[self.h(k)]

    def delete(self, k):
        chain = self.table[self.h(k)]
        if k in chain:
            chain.remove(k)


ht = HashTable(10)
for k in (23, 43, 13, 27):
    ht.insert(k)
print(ht.table)
print("13 present?", ht.search(13))`,
    },
    quiz: [
      { q: 'With h(k) = k mod 10, where does 47 go?', o: ['4', '7', '47', '0'], a: 1, e: '47 mod 10 = 7.' },
      { q: 'Primary clustering is a problem of…', o: ['Separate chaining', 'Linear probing', 'Quadratic probing', 'Division method'], a: 1, e: 'Linear probing creates long runs of filled slots.' },
      { q: 'Load factor α is defined as…', o: ['m / n', 'n / m', 'n × m', 'n − m'], a: 1, e: 'Number of keys divided by table size.' },
      { q: 'Why mark a deleted slot as DELETED instead of EMPTY?', o: ['To save memory', 'So searches continue probing past it', 'To sort the table', 'It is faster to write'], a: 1, e: 'An EMPTY slot would wrongly stop the search for keys placed after it.' },
    ],
    refs: ['Thomas H. Cormen et al., Introduction to Algorithms, MIT Press — Ch. 11.', 'Reema Thareja, Data Structures Using C, Oxford University Press — Ch. 15.'],
  },
  {
    id: 'bfs',
    title: 'Breadth First Search (BFS)',
    cat: 'Graphs',
    level: 'Intermediate',
    sim: { type: 'graph', algo: 'bfs' },
    aim: 'To simulate Breadth First Search on an undirected graph using a queue and to obtain the BFS traversal order and BFS tree.',
    theory: `
<p>A <b>graph</b> G = (V, E) is a set of vertices connected by edges. It can be stored as an <b>adjacency matrix</b> or an <b>adjacency list</b>.</p>
<p><b>BFS</b> explores the graph <b>level by level</b>: first the start vertex, then all its neighbours, then their neighbours, and so on. It uses a <b>queue</b>.</p>
<ol><li>Mark the start vertex visited and enqueue it.</li><li>Dequeue a vertex u and visit it.</li><li>Enqueue every unvisited neighbour of u and mark it visited.</li><li>Repeat until the queue is empty.</li></ol>
<h4>Uses</h4>
<ul><li>Shortest path (fewest edges) in an unweighted graph.</li><li>Finding connected components, checking if a graph is bipartite.</li><li>Web crawlers and social network “friends of friends”.</li></ul>
<div class="note">In this simulator, neighbours are visited in alphabetical order.</div>`,
    complexity: [['Time (adjacency list)', 'O(V + E)'], ['Time (adjacency matrix)', 'O(V²)'], ['Space', 'O(V)']],
    pseudo: ['BFS(G, s):', '  mark s visited; enqueue(s)', '  while queue is not empty:', '    u ← dequeue(); visit u', '    for each neighbour v of u:', '      if v not visited: mark v visited; enqueue(v)', '  end'],
    procedure: ['Choose the start vertex.', 'Press Play, or step with Next/Previous.', 'Watch the queue panel: vertices join at the back and leave from the front.', 'Thick coloured edges form the BFS tree.', 'Click Random Graph to practise on a new graph, and predict the order before playing.'],
    code: {
      C: `#include <stdio.h>
#define V 8

${graphCodeAdj}
int adj[V][V] = {
    {0,1,1,0,0,0,0,0}, {1,0,0,1,1,0,0,0}, {1,0,0,0,0,1,1,0}, {0,1,0,0,0,0,0,1},
    {0,1,0,0,0,1,0,1}, {0,0,1,0,1,0,0,0}, {0,0,1,0,0,0,0,1}, {0,0,0,1,1,0,1,0}};

void bfs(int s) {
    int visited[V] = {0}, q[V], front = 0, rear = 0;
    visited[s] = 1; q[rear++] = s;
    while (front < rear) {
        int u = q[front++];
        printf("%c ", 'A' + u);
        for (int v = 0; v < V; v++)
            if (adj[u][v] && !visited[v]) { visited[v] = 1; q[rear++] = v; }
    }
    printf("\\n");
}

int main(void) { bfs(0); return 0; }   /* A B C D E F G H */`,
      Python: `from collections import deque

graph = {
    'A': ['B', 'C'], 'B': ['A', 'D', 'E'], 'C': ['A', 'F', 'G'], 'D': ['B', 'H'],
    'E': ['B', 'F', 'H'], 'F': ['C', 'E'], 'G': ['C', 'H'], 'H': ['D', 'E', 'G'],
}

def bfs(g, s):
    visited, order, q = {s}, [], deque([s])
    while q:
        u = q.popleft()
        order.append(u)
        for v in g[u]:
            if v not in visited:
                visited.add(v)
                q.append(v)
    return order


print(bfs(graph, 'A'))   # ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']`,
    },
    quiz: [
      { q: 'BFS uses which data structure?', o: ['Stack', 'Queue', 'Priority queue', 'Hash table'], a: 1, e: 'A FIFO queue gives level-by-level order.' },
      { q: 'Time complexity of BFS with an adjacency list?', o: ['O(V)', 'O(E)', 'O(V + E)', 'O(V²)'], a: 2, e: 'Every vertex and every edge is processed once.' },
      { q: 'BFS finds the shortest path in…', o: ['Weighted graphs', 'Unweighted graphs', 'Negative-weight graphs', 'No graphs'], a: 1, e: 'It reaches vertices in order of number of edges from the start.' },
      { q: 'When is a vertex marked visited in BFS?', o: ['When dequeued', 'When enqueued', 'At the end', 'Never'], a: 1, e: 'Marking on enqueue stops the same vertex being added twice.' },
    ],
    refs: graphRefs,
  },
  {
    id: 'dfs',
    title: 'Depth First Search (DFS)',
    cat: 'Graphs',
    level: 'Intermediate',
    sim: { type: 'graph', algo: 'dfs' },
    aim: 'To simulate recursive Depth First Search on an undirected graph and observe the recursion (call) stack and backtracking.',
    theory: `
<p><b>DFS</b> goes <b>as deep as possible</b> along one path before backtracking. It is naturally written with <b>recursion</b>; the call stack remembers where to return.</p>
<ol><li>Visit vertex u and mark it visited.</li><li>For each unvisited neighbour v, call DFS(v).</li><li>When all neighbours are done, return (backtrack).</li></ol>
<h4>Uses</h4>
<ul><li>Detecting cycles, topological sorting.</li><li>Finding connected and strongly connected components.</li><li>Solving mazes and puzzles (backtracking).</li></ul>
<div class="note">BFS vs DFS: BFS uses a queue and spreads in layers; DFS uses a stack (or recursion) and dives deep first.</div>`,
    complexity: [['Time (adjacency list)', 'O(V + E)'], ['Time (adjacency matrix)', 'O(V²)'], ['Space', 'O(V) recursion stack']],
    pseudo: ['DFS(G, u):', '  mark u visited; visit u', '  for each neighbour v of u:', '    if v is visited: skip', '    else: DFS(G, v)', '  return  // backtrack'],
    procedure: ['Choose the start vertex.', 'Press Play and watch the call-stack panel grow as DFS goes deeper.', 'When a vertex has no unvisited neighbours, it is popped (backtrack).', 'Compare the DFS order with the BFS order on the same graph.', 'Try a random graph and predict the order before you play it.'],
    code: {
      C: `#include <stdio.h>
#define V 8

${graphCodeAdj}
int adj[V][V] = {
    {0,1,1,0,0,0,0,0}, {1,0,0,1,1,0,0,0}, {1,0,0,0,0,1,1,0}, {0,1,0,0,0,0,0,1},
    {0,1,0,0,0,1,0,1}, {0,0,1,0,1,0,0,0}, {0,0,1,0,0,0,0,1}, {0,0,0,1,1,0,1,0}};
int visited[V];

void dfs(int u) {
    visited[u] = 1;
    printf("%c ", 'A' + u);
    for (int v = 0; v < V; v++)
        if (adj[u][v] && !visited[v]) dfs(v);
}

int main(void) { dfs(0); printf("\\n"); return 0; }   /* A B D H E F C G */`,
      Python: `graph = {
    'A': ['B', 'C'], 'B': ['A', 'D', 'E'], 'C': ['A', 'F', 'G'], 'D': ['B', 'H'],
    'E': ['B', 'F', 'H'], 'F': ['C', 'E'], 'G': ['C', 'H'], 'H': ['D', 'E', 'G'],
}

def dfs(g, u, visited=None, order=None):
    if visited is None:
        visited, order = set(), []
    visited.add(u)
    order.append(u)
    for v in g[u]:
        if v not in visited:
            dfs(g, v, visited, order)
    return order


print(dfs(graph, 'A'))   # ['A', 'B', 'D', 'H', 'E', 'F', 'C', 'G']`,
    },
    quiz: [
      { q: 'Recursive DFS implicitly uses a…', o: ['Queue', 'Stack', 'Heap', 'Deque'], a: 1, e: 'The function call stack.' },
      { q: 'DFS is commonly used for…', o: ['Shortest unweighted paths', 'Topological sorting', 'Hashing', 'Heap building'], a: 1, e: 'Finishing order of DFS gives a topological order.' },
      { q: 'Time complexity of DFS on an adjacency matrix?', o: ['O(V)', 'O(V + E)', 'O(V²)', 'O(E²)'], a: 2, e: 'Each vertex scans a full row of V entries.' },
      { q: 'Backtracking in DFS happens when…', o: ['The queue is empty', 'All neighbours of a vertex are visited', 'An edge has weight 0', 'The graph is directed'], a: 1, e: 'DFS returns to the previous vertex.' },
    ],
    refs: graphRefs,
  },
  {
    id: 'dijkstra',
    title: 'Dijkstra’s Shortest Path',
    cat: 'Graphs',
    level: 'Advanced',
    sim: { type: 'graph', algo: 'dijkstra' },
    aim: 'To simulate Dijkstra’s algorithm and find the shortest distance from a source vertex to every other vertex in a weighted graph.',
    theory: `
<p><b>Dijkstra’s algorithm</b> finds the shortest paths from one source to all vertices in a graph with <b>non-negative</b> edge weights. It is a <b>greedy</b> algorithm.</p>
<ol><li>Set <code>dist[source] = 0</code> and every other distance to ∞.</li><li>Pick the unvisited vertex u with the smallest distance and mark it final.</li><li><b>Relax</b> each edge (u, v, w): if <code>dist[u] + w &lt; dist[v]</code>, update <code>dist[v]</code> and set <code>prev[v] = u</code>.</li><li>Repeat until all vertices are final.</li></ol>
<p>Following <code>prev[]</code> backwards from any vertex gives its shortest path.</p>
<div class="note">Dijkstra does not work with negative edge weights. Use Bellman–Ford for those.</div>
<h4>Uses</h4><ul><li>GPS and map routing, network routing (OSPF).</li></ul>`,
    complexity: [['Simple array', 'O(V²)'], ['Binary heap', 'O((V + E) log V)'], ['Space', 'O(V)']],
    pseudo: ['Dijkstra(G, s):', '  dist[v] ← ∞ for all v; dist[s] ← 0', '  while unvisited vertices remain:', '    u ← unvisited vertex with smallest dist; mark final', '    for each neighbour v of u with weight w:', '      if dist[u] + w < dist[v]:', '        dist[v] ← dist[u] + w; prev[v] ← u', '  return dist, prev'],
    procedure: ['Choose the source vertex.', 'Press Play. The distance table on the right updates on every relaxation.', 'Dark vertices are final; the highlighted edge is being relaxed.', 'Coloured edges form the shortest-path tree.', 'Click Random Graph for new weights, and check one path by hand.'],
    code: {
      C: `#include <stdio.h>
#include <limits.h>
#define V 8
#define INF INT_MAX

/* 0 = no edge. Sample graph A..H */
int g[V][V] = {
    {0,4,2,0,0,0,0,0}, {4,0,5,10,3,0,0,0}, {2,5,0,0,0,8,7,0}, {0,10,0,0,0,0,0,6},
    {0,3,0,0,0,1,0,9}, {0,0,8,0,1,0,0,4}, {0,0,7,0,0,0,0,3}, {0,0,0,6,9,4,3,0}};

void dijkstra(int s) {
    int dist[V], done[V] = {0};
    for (int i = 0; i < V; i++) dist[i] = INF;
    dist[s] = 0;
    for (int c = 0; c < V; c++) {
        int u = -1;
        for (int i = 0; i < V; i++)
            if (!done[i] && (u == -1 || dist[i] < dist[u])) u = i;
        if (dist[u] == INF) break;
        done[u] = 1;
        for (int v = 0; v < V; v++)
            if (g[u][v] && !done[v] && dist[u] + g[u][v] < dist[v])
                dist[v] = dist[u] + g[u][v];
    }
    for (int i = 0; i < V; i++) printf("%c: %d\\n", 'A' + i, dist[i]);
}

int main(void) { dijkstra(0); return 0; }`,
      Python: `import heapq

graph = {
    'A': {'B': 4, 'C': 2}, 'B': {'A': 4, 'C': 5, 'D': 10, 'E': 3},
    'C': {'A': 2, 'B': 5, 'F': 8, 'G': 7}, 'D': {'B': 10, 'H': 6},
    'E': {'B': 3, 'F': 1, 'H': 9}, 'F': {'C': 8, 'E': 1, 'H': 4},
    'G': {'C': 7, 'H': 3}, 'H': {'D': 6, 'E': 9, 'F': 4, 'G': 3},
}

def dijkstra(g, s):
    dist = {v: float('inf') for v in g}
    dist[s] = 0
    pq = [(0, s)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in g[u].items():
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist


print(dijkstra(graph, 'A'))`,
    },
    quiz: [
      { q: 'Dijkstra’s algorithm fails with…', o: ['Zero weights', 'Negative weights', 'Large weights', 'Undirected edges'], a: 1, e: 'A negative edge can lower a distance already marked final.' },
      { q: 'Dijkstra’s algorithm is an example of…', o: ['Divide and conquer', 'Greedy method', 'Backtracking', 'Brute force'], a: 1, e: 'It always picks the closest unfinished vertex.' },
      { q: 'Initial distance of every vertex except the source is…', o: ['0', '1', '∞', '−1'], a: 2, e: 'Unknown distances start at infinity.' },
      { q: 'With a binary heap, the time complexity is…', o: ['O(V²)', 'O((V + E) log V)', 'O(VE)', 'O(E)'], a: 1, e: 'Each heap operation costs O(log V).' },
    ],
    refs: graphRefs,
  },
  {
    id: 'kruskal',
    title: 'Kruskal’s Minimum Spanning Tree',
    cat: 'Graphs',
    level: 'Advanced',
    sim: { type: 'graph', algo: 'kruskal' },
    aim: 'To simulate Kruskal’s algorithm using the Union–Find data structure and build a Minimum Spanning Tree of a weighted graph.',
    theory: `
<p>A <b>spanning tree</b> connects all V vertices using exactly V − 1 edges and no cycles. A <b>Minimum Spanning Tree (MST)</b> is the spanning tree with the smallest total weight.</p>
<h4>Kruskal’s algorithm (greedy)</h4>
<ol><li>Sort all edges by weight.</li><li>Take the lightest edge. If its two ends are in <b>different sets</b>, add it to the MST and join the sets.</li><li>If both ends are already in the same set, the edge would form a <b>cycle</b>, so skip it.</li><li>Stop when the MST has V − 1 edges.</li></ol>
<p>The sets are managed by a <b>Disjoint Set (Union–Find)</b> structure with <code>Find</code> and <code>Union</code> operations.</p>
<h4>Uses</h4><ul><li>Designing cheap networks: cables, roads, pipelines.</li><li>Clustering in machine learning.</li></ul>`,
    complexity: [['Sorting edges', 'O(E log E)'], ['Union–Find operations', 'almost O(1) each'], ['Total', 'O(E log E)'], ['Space', 'O(V + E)']],
    pseudo: ['Kruskal(G):', '  sort edges by weight; MST ← ∅', '  for each edge (u, v) in sorted order:', '    if Find(u) ≠ Find(v):', '      add (u, v) to MST; Union(u, v)', '    else: skip (would form a cycle)', '  return MST'],
    procedure: ['Press Play. The edge list on the right is sorted by weight.', 'The highlighted edge is being checked.', 'Green edges join the MST; red dashed edges are rejected because they form a cycle.', 'Read the running MST weight below the edge list.', 'Click Random Graph and try to find the MST by hand first.'],
    code: {
      C: `#include <stdio.h>
#include <stdlib.h>

typedef struct { int u, v, w; } Edge;
int parent[20];

int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }
int cmp(const void *a, const void *b) { return ((Edge *)a)->w - ((Edge *)b)->w; }

int main(void) {
    int V = 8;
    Edge e[] = {{0,1,4},{0,2,2},{1,2,5},{1,3,10},{1,4,3},{2,5,8},
                {2,6,7},{4,5,1},{3,7,6},{4,7,9},{5,7,4},{6,7,3}};
    int E = sizeof(e) / sizeof(e[0]), total = 0, taken = 0;
    for (int i = 0; i < V; i++) parent[i] = i;
    qsort(e, E, sizeof(Edge), cmp);
    for (int i = 0; i < E && taken < V - 1; i++) {
        int a = find(e[i].u), b = find(e[i].v);
        if (a != b) {
            parent[a] = b;
            total += e[i].w; taken++;
            printf("%c - %c : %d\\n", 'A' + e[i].u, 'A' + e[i].v, e[i].w);
        }
    }
    printf("MST weight = %d\\n", total);   /* 23 */
    return 0;
}`,
      Python: `def kruskal(n, edges):
    parent = list(range(n))

    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]

    mst, total = [], 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        a, b = find(u), find(v)
        if a != b:
            parent[a] = b
            mst.append((u, v, w))
            total += w
    return mst, total


edges = [(0,1,4),(0,2,2),(1,2,5),(1,3,10),(1,4,3),(2,5,8),
         (2,6,7),(4,5,1),(3,7,6),(4,7,9),(5,7,4),(6,7,3)]
print(kruskal(8, edges))   # total weight 23`,
    },
    quiz: [
      { q: 'An MST of a graph with V vertices has how many edges?', o: ['V', 'V − 1', 'V + 1', 'E'], a: 1, e: 'Any spanning tree of V vertices has V − 1 edges.' },
      { q: 'Kruskal’s algorithm rejects an edge when…', o: ['It is the heaviest', 'Both ends are in the same set', 'It is the lightest', 'It touches the root'], a: 1, e: 'Adding it would create a cycle.' },
      { q: 'Which structure detects cycles in Kruskal’s algorithm?', o: ['Stack', 'Queue', 'Union–Find', 'Heap'], a: 2, e: 'Find tells which set a vertex belongs to.' },
      { q: 'Overall time complexity of Kruskal’s algorithm?', o: ['O(V²)', 'O(E log E)', 'O(V + E)', 'O(E²)'], a: 1, e: 'Sorting the edges dominates.' },
    ],
    refs: graphRefs,
  },
];
