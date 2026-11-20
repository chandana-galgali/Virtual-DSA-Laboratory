import { SITE } from '../config.js';
import { EXPERIMENTS, CATEGORIES } from '../data/experiments.js';

export default function About() {
  const d = SITE.developer;
  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="crumbs"><a href="#/">Home</a> / About</div>
          <h1>About the Lab</h1>
          <p>{SITE.department}, {SITE.college}</p>
        </div>
      </div>
      <div className="container two" style={{ marginTop: 24 }}>
        <div className="card pad">
          <h2>What is the {SITE.labName}?</h2>
          <p>The {SITE.labName} is an interactive, browser-based laboratory for the Data Structures course at {SITE.collegeShort}. It was built for {SITE.studentsImpacted} {SITE.audience} to simulate core data structures and algorithms, boost practical understanding and bridge the gap between theory and implementation.</p>
          <p>Every experiment follows the familiar lab-manual format — <b>Aim, Theory, Procedure, Simulation, Code, Quiz and References</b> — so students can prepare before a practical session or revise at home, on any device, without installing anything.</p>
          <h3>Learning objectives</h3>
          <ul>
            <li>Visualise how data moves inside arrays, stacks, queues, linked lists, trees, hash tables and graphs.</li>
            <li>Connect each animation step to the matching line of pseudocode.</li>
            <li>Compare algorithms using live counters for comparisons and swaps.</li>
            <li>Practise implementation with clean C and Python programs.</li>
          </ul>
          <h3>Coverage</h3>
          <p>{EXPERIMENTS.length} experiments across {CATEGORIES.length} topics: {CATEGORIES.map((c) => c.name).join(', ')}.</p>
          <h3>Technology</h3>
          <div className="tech">
            {['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SVG', 'Vite', 'Figma (UI design)', 'Git & GitHub Pages'].map((t) => <span key={t} className="chip gray">{t}</span>)}
          </div>
          <p style={{ marginTop: 14, color: 'var(--muted)', fontSize: 14 }}>All algorithms are written as separate, testable JavaScript modules that record each step as a “frame”. The React components only play those frames back, so the logic and the visuals stay in sync.</p>
        </div>
        <div className="card dev">
          <div className="avatar">{d.name.split(' ').map((w) => w[0]).join('')}</div>
          <span className="eyebrow">Designed & developed by</span>
          <h3 style={{ margin: '0 0 4px' }}>{d.name}</h3>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: 14 }}>{d.role}</p>
          <p style={{ color: 'var(--muted)', fontSize: 14 }}>{d.builtAs}</p>
          <div className="links">
            <a className="btn sm" href={d.portfolio} target="_blank" rel="noreferrer">Portfolio</a>
            <a className="btn ghost sm" href={d.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn ghost sm" href={d.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
    </>
  );
}
