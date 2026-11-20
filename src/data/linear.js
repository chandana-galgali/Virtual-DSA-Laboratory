/* Experiment content: Stacks, Queues, Linked Lists */

export const linear = [
  {
    id: 'stack',
    title: 'Stack using Array',
    cat: 'Stacks & Queues',
    level: 'Beginner',
    sim: { type: 'stack' },
    aim: 'To implement a Stack using an array and simulate PUSH, POP and PEEK operations, including overflow and underflow conditions.',
    theory: `
<p>A <b>stack</b> is a linear data structure that follows <b>LIFO</b> (Last In, First Out). Think of a pile of plates: you add and remove plates only from the top.</p>
<h4>Operations</h4>
<ul><li><b>PUSH(x)</b>: add x on top. If the stack is full, this is <b>overflow</b>.</li><li><b>POP()</b>: remove and return the top element. If the stack is empty, this is <b>underflow</b>.</li><li><b>PEEK()</b>: read the top element without removing it.</li></ul>
<p>With an array, a variable <code>top</code> stores the index of the top element. It starts at −1 (empty).</p>
<h4>Applications</h4>
<ul><li>Function calls and recursion (the call stack).</li><li>Undo/redo, browser back button.</li><li>Expression conversion and evaluation, bracket matching.</li></ul>`,
    complexity: [['PUSH', 'O(1)'], ['POP', 'O(1)'], ['PEEK', 'O(1)'], ['Space', 'O(n)']],
    pseudo: ['PUSH(x):', '  if top = MAX-1: print "Stack Overflow"; return', '  top ← top + 1; S[top] ← x', 'POP():', '  if top = -1: print "Stack Underflow"; return', '  x ← S[top]; top ← top - 1; return x', 'PEEK(): if top = -1: "Empty" else return S[top]'],
    procedure: ['Choose the stack size (MAX).', 'Type a value and click PUSH. Watch it appear on top.', 'Click POP to remove the top element, or PEEK to read it.', 'Keep pushing until the stack is full to see Stack Overflow.', 'Pop everything and pop once more to see Stack Underflow.'],
    code: {
      C: `#include <stdio.h>
#define MAX 5

int stack[MAX], top = -1;

void push(int x) {
    if (top == MAX - 1) { printf("Stack Overflow\\n"); return; }
    stack[++top] = x;
}

int pop(void) {
    if (top == -1) { printf("Stack Underflow\\n"); return -1; }
    return stack[top--];
}

int peek(void) { return top == -1 ? -1 : stack[top]; }

int main(void) {
    push(10); push(20); push(30);
    printf("Popped: %d\\n", pop());
    printf("Top: %d\\n", peek());
    return 0;
}`,
      Python: `class Stack:
    def __init__(self, size):
        self.size, self.items = size, []

    def push(self, x):
        if len(self.items) == self.size:
            print("Stack Overflow"); return
        self.items.append(x)

    def pop(self):
        if not self.items:
            print("Stack Underflow"); return None
        return self.items.pop()

    def peek(self):
        return self.items[-1] if self.items else None


s = Stack(5)
s.push(10); s.push(20); s.push(30)
print("Popped:", s.pop())
print("Top:", s.peek())`,
    },
    quiz: [
      { q: 'A stack follows which order?', o: ['FIFO', 'LIFO', 'Random', 'Priority'], a: 1, e: 'Last In, First Out: the last element pushed is popped first.' },
      { q: 'Initial value of top in an empty array stack is…', o: ['0', '1', '−1', 'MAX'], a: 2, e: 'top = −1 means there is no element.' },
      { q: 'Popping from an empty stack causes…', o: ['Overflow', 'Underflow', 'Segmentation', 'Nothing'], a: 1, e: 'Removing from an empty stack is underflow.' },
      { q: 'Push 1, 2, 3 then pop twice. What is on top?', o: ['1', '2', '3', 'Empty'], a: 0, e: 'Pops remove 3 and 2, leaving 1 on top.' },
    ],
    refs: ['Reema Thareja, Data Structures Using C, Oxford University Press — Ch. 7 (Stacks).', 'Seymour Lipschutz, Data Structures with C, McGraw Hill — Ch. 6.'],
  },
  {
    id: 'infix-postfix',
    title: 'Infix to Postfix (Stack Application)',
    cat: 'Stacks & Queues',
    level: 'Intermediate',
    sim: { type: 'infix' },
    aim: 'To convert an infix expression into postfix using a stack, and to evaluate a numeric postfix expression.',
    theory: `
<p>We normally write expressions in <b>infix</b> form (<code>A + B</code>). Computers find <b>postfix</b> form (<code>A B +</code>) easier because it needs no brackets and no precedence rules while evaluating.</p>
<h4>Conversion rules (scan left to right)</h4>
<ol><li><b>Operand</b> → write it to the output.</li><li><b>(</b> → push it on the stack.</li><li><b>)</b> → pop to output until <b>(</b> is found; discard both brackets.</li><li><b>Operator</b> → pop operators with higher or equal precedence to the output, then push it. (<code>^</code> is right-associative, so equal-precedence <code>^</code> is not popped.)</li><li>At the end, pop everything left on the stack.</li></ol>
<p>Precedence: <code>^</code> &gt; <code>* / %</code> &gt; <code>+ −</code>.</p>
<h4>Postfix evaluation</h4>
<p>Push numbers. On an operator, pop <b>b</b> then <b>a</b>, compute <code>a op b</code>, and push the result. The final value on the stack is the answer.</p>
<div class="note">Example: A + B * (C − D) / E → A B C D − * E / +</div>`,
    complexity: [['Conversion', 'O(n)'], ['Evaluation', 'O(n)'], ['Space', 'O(n) for the stack']],
    pseudo: ['INFIX_TO_POSTFIX(expr):', '  scan each symbol from left to right', '  if operand: append to output', "  if '(': push onto stack", "  if ')': pop to output until '('; discard '('", '  if operator: while top has higher/equal precedence: pop to output', '    push the operator', '  at end: pop all remaining operators to output', '  return output', 'EVALUATE_POSTFIX(postfix):', '  if number: push it', '  if operator: b ← pop; a ← pop; push(a op b)', '  result ← pop'],
    procedure: ['Type an infix expression such as A+B*(C-D)/E, or pick a sample.', 'Click Convert and press Play.', 'Follow the table: each row shows the symbol read, the action, the stack and the output.', 'For a numeric expression such as (12+3)*4-6/2, click Evaluate to see the postfix being evaluated.', 'Try a wrong expression like (A+B to see error handling.'],
    code: {
      C: `#include <stdio.h>
#include <ctype.h>
#include <string.h>

char st[100]; int top = -1;
void push(char c) { st[++top] = c; }
char pop(void)    { return st[top--]; }
int prec(char c) {
    if (c == '^') return 3;
    if (c == '*' || c == '/' || c == '%') return 2;
    if (c == '+' || c == '-') return 1;
    return 0;
}

int main(void) {
    char in[100], out[100]; int k = 0;
    printf("Infix: "); scanf("%99s", in);
    for (int i = 0; in[i]; i++) {
        char c = in[i];
        if (isalnum(c)) out[k++] = c;
        else if (c == '(') push(c);
        else if (c == ')') { while (top != -1 && st[top] != '(') out[k++] = pop(); pop(); }
        else {
            while (top != -1 && prec(st[top]) >= prec(c) && !(c == '^' && st[top] == '^'))
                out[k++] = pop();
            push(c);
        }
    }
    while (top != -1) out[k++] = pop();
    out[k] = '\\0';
    printf("Postfix: %s\\n", out);
    return 0;
}`,
      Python: `PREC = {'^': 3, '*': 2, '/': 2, '%': 2, '+': 1, '-': 1}

def infix_to_postfix(expr):
    out, stack = [], []
    for c in expr.replace(" ", ""):
        if c.isalnum():
            out.append(c)
        elif c == '(':
            stack.append(c)
        elif c == ')':
            while stack and stack[-1] != '(':
                out.append(stack.pop())
            stack.pop()
        else:
            while (stack and stack[-1] != '(' and
                   (PREC[stack[-1]] > PREC[c] or (PREC[stack[-1]] == PREC[c] and c != '^'))):
                out.append(stack.pop())
            stack.append(c)
    while stack:
        out.append(stack.pop())
    return "".join(out)


print(infix_to_postfix("A+B*(C-D)/E"))   # ABCD-*E/+`,
    },
    quiz: [
      { q: 'Postfix of A + B * C is…', o: ['A B + C *', 'A B C * +', '+ A * B C', 'A B C + *'], a: 1, e: '* has higher precedence, so B C * is formed first.' },
      { q: 'Which data structure is used for the conversion?', o: ['Queue', 'Stack', 'Tree', 'Graph'], a: 1, e: 'Operators wait on a stack until they can be output.' },
      { q: 'Evaluate postfix 5 3 + 2 *', o: ['11', '16', '13', '10'], a: 1, e: '(5 + 3) × 2 = 16.' },
      { q: 'Which operator is right-associative?', o: ['+', '−', '*', '^'], a: 3, e: 'a ^ b ^ c means a ^ (b ^ c).' },
    ],
    refs: ['Reema Thareja, Data Structures Using C, Oxford University Press — Sec. 7.7.', 'Aaron M. Tenenbaum, Data Structures Using C, Pearson — Ch. 2.'],
  },
  {
    id: 'circular-queue',
    title: 'Circular Queue',
    cat: 'Stacks & Queues',
    level: 'Beginner',
    sim: { type: 'queue' },
    aim: 'To implement a Circular Queue using an array and simulate ENQUEUE and DEQUEUE with wrap-around of the front and rear pointers.',
    theory: `
<p>A <b>queue</b> follows <b>FIFO</b> (First In, First Out), like a ticket line. Elements are added at the <b>rear</b> and removed from the <b>front</b>.</p>
<p>In a simple array queue, slots freed at the front can never be reused. A <b>circular queue</b> fixes this by wrapping indices around with the modulo operator:</p>
<p><code>rear = (rear + 1) % N</code> and <code>front = (front + 1) % N</code></p>
<h4>Conditions</h4>
<ul><li><b>Empty</b>: <code>front = −1</code></li><li><b>Full</b>: <code>(rear + 1) % N = front</code></li></ul>
<h4>Applications</h4>
<ul><li>CPU scheduling (round robin), printer spooling.</li><li>Keyboard and network buffers, traffic light systems.</li></ul>`,
    complexity: [['ENQUEUE', 'O(1)'], ['DEQUEUE', 'O(1)'], ['Space', 'O(N)']],
    pseudo: ['ENQUEUE(x):', '  if (rear+1) % N = front: print "Queue Overflow"; return', '  if front = -1: front ← 0', '  rear ← (rear+1) % N; Q[rear] ← x', 'DEQUEUE():', '  if front = -1: print "Queue Underflow"; return', '  x ← Q[front]', '  if front = rear: front ← rear ← -1', '  else: front ← (front+1) % N'],
    procedure: ['Choose the queue size N.', 'Type a value and click ENQUEUE. Watch the R (rear) pointer move.', 'Click DEQUEUE to remove from the F (front) pointer.', 'Fill the queue, dequeue two items, then enqueue again to see the rear wrap around to index 0.', 'Try dequeuing from an empty queue to see underflow.'],
    code: {
      C: `#include <stdio.h>
#define N 5

int q[N], front = -1, rear = -1;

void enqueue(int x) {
    if ((rear + 1) % N == front) { printf("Queue Overflow\\n"); return; }
    if (front == -1) front = 0;
    rear = (rear + 1) % N;
    q[rear] = x;
}

int dequeue(void) {
    if (front == -1) { printf("Queue Underflow\\n"); return -1; }
    int x = q[front];
    if (front == rear) front = rear = -1;
    else front = (front + 1) % N;
    return x;
}

int main(void) {
    enqueue(10); enqueue(20); enqueue(30);
    printf("Dequeued: %d\\n", dequeue());
    enqueue(40);
    printf("Dequeued: %d\\n", dequeue());
    return 0;
}`,
      Python: `class CircularQueue:
    def __init__(self, n):
        self.n, self.q = n, [None] * n
        self.front = self.rear = -1

    def enqueue(self, x):
        if (self.rear + 1) % self.n == self.front:
            print("Queue Overflow"); return
        if self.front == -1:
            self.front = 0
        self.rear = (self.rear + 1) % self.n
        self.q[self.rear] = x

    def dequeue(self):
        if self.front == -1:
            print("Queue Underflow"); return None
        x = self.q[self.front]
        if self.front == self.rear:
            self.front = self.rear = -1
        else:
            self.front = (self.front + 1) % self.n
        return x


cq = CircularQueue(5)
for v in (10, 20, 30):
    cq.enqueue(v)
print("Dequeued:", cq.dequeue())`,
    },
    quiz: [
      { q: 'A queue follows which order?', o: ['LIFO', 'FIFO', 'FILO', 'Random'], a: 1, e: 'First In, First Out.' },
      { q: 'Full condition of a circular queue of size N?', o: ['rear = N − 1', '(rear + 1) % N = front', 'front = 0', 'front = rear'], a: 1, e: 'The next rear position would hit front.' },
      { q: 'Main advantage of a circular queue over a linear array queue?', o: ['Faster search', 'Reuses empty slots at the front', 'Sorted storage', 'No size limit'], a: 1, e: 'Indices wrap around, so freed slots are reused.' },
      { q: 'With N = 5 and rear = 4, the next rear is…', o: ['5', '0', '4', '−1'], a: 1, e: '(4 + 1) % 5 = 0.' },
    ],
    refs: ['Reema Thareja, Data Structures Using C, Oxford University Press — Ch. 8 (Queues).', 'Seymour Lipschutz, Data Structures with C, McGraw Hill — Ch. 6.'],
  },
  {
    id: 'singly-linked-list',
    title: 'Singly Linked List',
    cat: 'Linked Lists',
    level: 'Intermediate',
    sim: { type: 'linkedlist' },
    aim: 'To implement a Singly Linked List and simulate insertion (head, tail, position), deletion, searching and reversal of nodes.',
    theory: `
<p>A <b>linked list</b> is a chain of <b>nodes</b>. Each node holds <b>data</b> and a pointer <b>next</b> to the following node. The first node is called <b>head</b>; the last node points to <b>NULL</b>.</p>
<h4>Array vs Linked List</h4>
<table class="mini"><tr><th></th><th>Array</th><th>Linked List</th></tr><tr><td>Size</td><td>Fixed</td><td>Grows and shrinks</td></tr><tr><td>Access i-th element</td><td>O(1)</td><td>O(n)</td></tr><tr><td>Insert at front</td><td>O(n) shift</td><td>O(1)</td></tr><tr><td>Memory</td><td>Contiguous</td><td>Scattered + pointer per node</td></tr></table>
<h4>Reversal (iterative)</h4>
<p>Use three pointers <code>prev</code>, <code>curr</code> and <code>next</code>. For each node: save <code>next</code>, point <code>curr.next</code> back to <code>prev</code>, and move both pointers ahead.</p>`,
    complexity: [['Insert at head', 'O(1)'], ['Insert at tail', 'O(n) (O(1) with tail pointer)'], ['Insert at position', 'O(n)'], ['Delete / Search', 'O(n)'], ['Reverse', 'O(n) time, O(1) space']],
    pseudo: ['// Node = [data | next]', 'newNode ← createNode(x)', 'newNode.next ← head            // insert at head', 'head ← newNode', '// insert at tail', 'if head = NULL: head ← newNode', 'else temp ← head; while temp.next ≠ NULL: temp ← temp.next', '  temp.next ← newNode', '// insert at pos: if pos > length → invalid', 'temp ← head; move pos-1 times', 'newNode.next ← temp.next', 'temp.next ← newNode', '// delete(x) / search(x): if head = NULL → empty', 'traverse: compare node.data with x', '  delete: prev.next ← node.next  (or head ← head.next)', '  free(node)', 'x not found', 'search: return position', 'REVERSE: prev ← NULL; curr ← head', '  while curr ≠ NULL: next ← curr.next', '    curr.next ← prev; prev ← curr; curr ← next', '  head ← prev'],
    procedure: ['Start with the sample list or click Clear.', 'Type a value and use Insert Head / Insert Tail, or give a position and click Insert at Position.', 'Use Delete or Search to watch the traversal pointer move node by node.', 'Click Reverse and follow the prev, curr and next pointers.', 'Read the highlighted pseudocode line for each step.'],
    code: {
      C: `#include <stdio.h>
#include <stdlib.h>

struct Node { int data; struct Node *next; };
struct Node *head = NULL;

struct Node *create(int x) {
    struct Node *n = malloc(sizeof *n);
    n->data = x; n->next = NULL;
    return n;
}
void insertHead(int x) { struct Node *n = create(x); n->next = head; head = n; }
void insertTail(int x) {
    struct Node *n = create(x);
    if (!head) { head = n; return; }
    struct Node *t = head;
    while (t->next) t = t->next;
    t->next = n;
}
void deleteValue(int x) {
    struct Node *t = head, *prev = NULL;
    while (t && t->data != x) { prev = t; t = t->next; }
    if (!t) { printf("%d not found\\n", x); return; }
    if (!prev) head = t->next; else prev->next = t->next;
    free(t);
}
void reverse(void) {
    struct Node *prev = NULL, *curr = head, *next;
    while (curr) { next = curr->next; curr->next = prev; prev = curr; curr = next; }
    head = prev;
}
void display(void) {
    for (struct Node *t = head; t; t = t->next) printf("%d -> ", t->data);
    printf("NULL\\n");
}

int main(void) {
    insertTail(10); insertTail(20); insertHead(5); insertTail(30);
    display();
    deleteValue(20); display();
    reverse(); display();
    return 0;
}`,
      Python: `class Node:
    def __init__(self, data):
        self.data, self.next = data, None


class LinkedList:
    def __init__(self):
        self.head = None

    def insert_head(self, x):
        n = Node(x); n.next = self.head; self.head = n

    def insert_tail(self, x):
        n = Node(x)
        if not self.head:
            self.head = n; return
        t = self.head
        while t.next:
            t = t.next
        t.next = n

    def delete(self, x):
        prev, t = None, self.head
        while t and t.data != x:
            prev, t = t, t.next
        if not t:
            print(x, "not found"); return
        if prev: prev.next = t.next
        else: self.head = t.next

    def reverse(self):
        prev, curr = None, self.head
        while curr:
            curr.next, prev, curr = prev, curr, curr.next
        self.head = prev

    def __str__(self):
        out, t = [], self.head
        while t:
            out.append(str(t.data)); t = t.next
        return " -> ".join(out + ["NULL"])


ll = LinkedList()
for v in (10, 20, 30):
    ll.insert_tail(v)
ll.insert_head(5); print(ll)
ll.delete(20);     print(ll)
ll.reverse();      print(ll)`,
    },
    quiz: [
      { q: 'The last node of a singly linked list points to…', o: ['head', 'itself', 'NULL', 'the previous node'], a: 2, e: 'NULL marks the end of the list.' },
      { q: 'Time to insert at the head of a linked list?', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], a: 0, e: 'Only two pointer changes are needed.' },
      { q: 'Accessing the k-th node takes…', o: ['O(1)', 'O(k)', 'O(log k)', 'O(k²)'], a: 1, e: 'You must follow next pointers from the head.' },
      { q: 'How many pointers does iterative reversal use?', o: ['1', '2', '3', '4'], a: 2, e: 'prev, curr and next.' },
    ],
    refs: ['Reema Thareja, Data Structures Using C, Oxford University Press — Ch. 6 (Linked Lists).', 'Seymour Lipschutz, Data Structures with C, McGraw Hill — Ch. 5.'],
  },
];
