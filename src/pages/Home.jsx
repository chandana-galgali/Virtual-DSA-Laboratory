import { useEffect, useState } from 'react';
import { SITE } from '../config.js';
import { EXPERIMENTS, CATEGORIES } from '../data/experiments.js';

/* Small looping bubble-sort animation for the hero card. */
function HeroBars() {
  const [state, setState] = useState({ a: [62, 28, 85, 40, 15, 73, 50, 33], j: 0, i: 0 });
  useEffect(() => {
    const t = setInterval(() => {
      setState(({ a, i, j }) => {
        const n = a.length;
        if (i >= n - 1) return { a: a.map(() => 10 + Math.floor(Math.random() * 85)), i: 0, j: 0 };
        const b = a.slice();
        if (b[j] > b[j + 1]) [b[j], b[j + 1]] = [b[j + 1], b[j]];
        return j + 1 >= n - 1 - i ? { a: b, i: i + 1, j: 0 } : { a: b, i, j: j + 1 };
      });
    }, 550);
    return () => clearInterval(t);
  }, []);
  const n = state.a.length;
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-bars">
        {state.a.map((v, k) => (
          <span key={k} style={{ height: `${v * 1.8}px` }} className={k === state.j || k === state.j + 1 ? 'hl' : k >= n - state.i ? 'ok' : ''} />
        ))}
      </div>
      <small>bubbleSort(A) · pass {state.i + 1} · compare A[{state.j}], A[{state.j + 1}]</small>
    </div>
  );
}

export default function Home() {
  const first = EXPERIMENTS[0];
  return (
    <>
      <section className="hero">
        <div className="container">
          <div>
            <span className="kicker">{SITE.college.toUpperCase()} · {SITE.department.toUpperCase()}</span>
            <h1>{SITE.labName}</h1>
            <p className="lead">{SITE.tagline}. Watch every comparison, swap and pointer change, follow the pseudocode line by line, and test yourself with quizzes.</p>
            <div className="actions">
              <a className="btn white" href="#/experiments">Explore Experiments →</a>
              <a className="btn outline-white" href={`#/experiments/${first.id}?tab=simulation`}>Try a Simulation</a>
            </div>
          </div>
          <HeroBars />
        </div>
      </section>

      <div className="container">
        <div className="stats">
          <div className="card stat"><b>{EXPERIMENTS.length}</b><span>Interactive experiments</span></div>
          <div className="card stat"><b>{CATEGORIES.length}</b><span>Topic areas</span></div>
          <div className="card stat"><b>{SITE.studentsImpacted}</b><span>Second-year students</span></div>
          <div className="card stat"><b>C + Python</b><span>Code for every experiment</span></div>
        </div>

        <section className="section">
          <div className="section-title"><span className="eyebrow">Why a virtual lab?</span><h2>Bridging theory and implementation</h2><p>Each experiment follows the standard lab format used in practical sessions.</p></div>
          <div className="features">
            <div className="card feature"><div className="ico">▶️</div><h3>Step-by-step simulation</h3><p>Play, pause, rewind and change speed. Every frame explains what just happened.</p></div>
            <div className="card feature"><div className="ico">🧾</div><h3>Live pseudocode</h3><p>The line being executed is highlighted, so the algorithm and the animation always match.</p></div>
            <div className="card feature"><div className="ico">💻</div><h3>Ready-to-run code</h3><p>Clean C and Python programs for every experiment, with one-click copy.</p></div>
            <div className="card feature"><div className="ico">✅</div><h3>Self-assessment</h3><p>Short quizzes with explanations. Your best score is saved in your browser.</p></div>
          </div>
        </section>

        <section className="section">
          <div className="section-title"><span className="eyebrow">Syllabus coverage</span><h2>Browse by topic</h2></div>
          <div className="cats">
            {CATEGORIES.map((c) => {
              const list = EXPERIMENTS.filter((e) => e.cat === c.name);
              return (
                <a key={c.name} className="card cat" href={`#/experiments?cat=${encodeURIComponent(c.name)}`}>
                  <div className="top"><span className="emoji">{c.icon}</span><span className="chip gray">{list.length} exp.</span></div>
                  <h3 style={{ margin: '8px 0 0' }}>{c.name}</h3>
                  <p>{c.blurb}</p>
                  <ul>{list.map((e) => <li key={e.id}>{e.title}</li>)}</ul>
                </a>
              );
            })}
          </div>
        </section>

        <section className="section">
          <div className="section-title"><span className="eyebrow">How to use</span><h2>Four steps for every experiment</h2></div>
          <div className="steps">
            <div className="card"><h3>Read the Aim & Theory</h3><p>Understand what the experiment shows and the idea behind it.</p></div>
            <div className="card"><h3>Follow the Procedure</h3><p>Know which buttons to press and what to observe.</p></div>
            <div className="card"><h3>Run the Simulation</h3><p>Enter your own input and step through the algorithm.</p></div>
            <div className="card"><h3>Take the Quiz</h3><p>Check your understanding and revise with the code.</p></div>
          </div>
        </section>

        <div className="cta">
          <div><h2 style={{ margin: 0 }}>Ready to start?</h2><p>Begin with Experiment 1: {first.title}.</p></div>
          <a className="btn white" href={`#/experiments/${first.id}`}>Start Experiment 1 →</a>
        </div>
      </div>
    </>
  );
}
