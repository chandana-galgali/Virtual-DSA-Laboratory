import { searchSort } from './searchSort.js';
import { linear } from './linear.js';
import { nonlinear } from './nonlinear.js';

/* All experiments in lab order. "no" is the experiment number shown to students. */
export const EXPERIMENTS = [...searchSort, ...linear, ...nonlinear].map((e, i) => ({ ...e, no: i + 1 }));

export const CATEGORIES = [
  { name: 'Searching', icon: '🔍', blurb: 'Find a key in a list, step by step.' },
  { name: 'Sorting', icon: '📊', blurb: 'Six classic sorting algorithms, bar by bar.' },
  { name: 'Stacks & Queues', icon: '🥞', blurb: 'LIFO, FIFO and a real stack application.' },
  { name: 'Linked Lists', icon: '🔗', blurb: 'Nodes, pointers, insertion and reversal.' },
  { name: 'Trees', icon: '🌳', blurb: 'Binary search trees and traversals.' },
  { name: 'Hashing', icon: '#️⃣', blurb: 'Hash functions and collision handling.' },
  { name: 'Graphs', icon: '🕸️', blurb: 'Traversals, shortest paths and MSTs.' },
];

export const getExperiment = (id) => EXPERIMENTS.find((e) => e.id === id);
