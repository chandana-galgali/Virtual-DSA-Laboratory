import { useState } from 'react';
import { EXPERIMENTS, getExperiment } from '../data/experiments.js';
import { loadProgress, saveScore } from '../progress.js';
import ArraySim from '../simulators/ArraySim.jsx';
import StackSim from '../simulators/StackSim.jsx';
import QueueSim from '../simulators/QueueSim.jsx';
import LinkedListSim from '../simulators/LinkedListSim.jsx';
import BSTSim from '../simulators/BSTSim.jsx';
import HashSim from '../simulators/HashSim.jsx';
import InfixSim from '../simulators/InfixSim.jsx';
import GraphSim from '../simulators/GraphSim.jsx';
import NotFound from './NotFound.jsx';

const SIMS = { array: ArraySim, stack: StackSim, queue: QueueSim, linkedlist: LinkedListSim, bst: BSTSim, hash: HashSim, infix: InfixSim, graph: GraphSim };

const TABS = [
  ['aim', '🎯', 'Aim'],
  ['theory', '📘', 'Theory'],
  ['procedure', '📝', 'Procedure'],
  ['simulation', '▶️', 'Simulation'],
  ['code', '💻', 'Code'],
  ['quiz', '✅', 'Quiz'],
  ['references', '📚', 'References'],
];

function Code({ code }) {
  const langs = Object.keys(code);
  const [lang, setLang] = useState(langs[0]);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code[lang]); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* clipboard blocked */ }
  };
  return (
    <>
      <div className="code-tabs">
        {langs.map((l) => <button key={l} className={l === lang ? 'on' : ''} onClick={() => setLang(l)}>{l}</button>)}
      </div>
      <div className="code-wrap">
        <button className="btn light sm copy" onClick={copy}>{copied ? '✔ Copied' : 'Copy'}</button>
        <pre><code>{code[lang]}</code></pre>
      </div>
    </>
  );
}

function Quiz({ exp }) {
  const [ans, setAns] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const score = exp.quiz.reduce((s, q, k) => s + (ans[k] === q.a ? 1 : 0), 0);
  const submit = () => { setSubmitted(true); saveScore(exp.id, score, exp.quiz.length); };
  return (
    <>
      {exp.quiz.map((q, k) => (
        <div key={k} className="card q">
          <p className="qt">Q{k + 1}. {q.q}</p>
          {q.o.map((o, j) => {
            let cls = '';
            if (submitted && j === q.a) cls = 'right';
            else if (submitted && ans[k] === j) cls = 'wrong';
            return (
              <label key={j} className={`opt ${cls}`}>
                <input type="radio" name={`q${k}`} disabled={submitted} checked={ans[k] === j} onChange={() => setAns({ ...ans, [k]: j })} />
                {o}
              </label>
            );
          })}
          {submitted && <div className="explain">{ans[k] === q.a ? '✔ Correct. ' : '✘ '}{q.e}</div>}
        </div>
      ))}
      <div className="card result">
        {submitted
          ? <><b>You scored {score} / {exp.quiz.length}{score === exp.quiz.length ? ' 🎉' : ''}</b><button className="btn ghost" onClick={() => { setAns({}); setSubmitted(false); }}>Try again</button></>
          : <><span>{Object.keys(ans).length} of {exp.quiz.length} answered</span><button className="btn" onClick={submit} disabled={Object.keys(ans).length < exp.quiz.length}>Submit answers</button></>}
      </div>
    </>
  );
}

export default function Experiment({ id, query }) {
  const exp = getExperiment(id);
  const [tab, setTab] = useState(TABS.some((t) => t[0] === query.tab) ? query.tab : 'aim');
  if (!exp) return <NotFound />;
  const idx = EXPERIMENTS.indexOf(exp);
  const prev = EXPERIMENTS[idx - 1];
  const next = EXPERIMENTS[idx + 1];
  const Sim = SIMS[exp.sim.type];
  const best = loadProgress()[exp.id];

  const choose = (t) => {
    setTab(t);
    window.history.replaceState(null, '', `#/experiments/${exp.id}?tab=${t}`);
  };

  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="crumbs"><a href="#/">Home</a> / <a href="#/experiments">Experiments</a> / {exp.cat}</div>
          <h1>Experiment {exp.no}: {exp.title}</h1>
          <p><span className="chip" style={{ background: 'rgba(255,255,255,.18)', color: '#fff' }}>{exp.cat}</span> <span className="chip" style={{ background: 'rgba(255,255,255,.18)', color: '#fff' }}>{exp.level}</span></p>
        </div>
      </div>
      <div className="container exp-layout">
        <nav className="card side" aria-label="Experiment sections">
          {TABS.map(([k, ico, label]) => (
            <button key={k} className={tab === k ? 'on' : ''} onClick={() => choose(k)} aria-current={tab === k}>{ico} {label}</button>
          ))}
          {best && <div className="score">Best quiz score: {best.score}/{best.total}</div>}
        </nav>
        <article className="card content" id="main">
          {tab === 'aim' && (
            <>
              <h2>Aim</h2>
              <div className="aim-box">{exp.aim}</div>
              <h4>Objectives</h4>
              <ul>
                <li>Understand how {exp.title} works and where it is used.</li>
                <li>Trace the algorithm step by step on your own input.</li>
                <li>Analyse its time and space complexity.</li>
                <li>Implement it in C or Python.</li>
              </ul>
              <div className="pager"><span /><button className="btn" onClick={() => choose('theory')}>Read the theory →</button></div>
            </>
          )}
          {tab === 'theory' && (
            <>
              <h2>Theory</h2>
              <div dangerouslySetInnerHTML={{ __html: exp.theory }} />
              <h4>Complexity</h4>
              <table className="cx"><tbody>{exp.complexity.map(([a, b]) => <tr key={a}><th>{a}</th><td>{b}</td></tr>)}</tbody></table>
              <h4>Pseudocode</h4>
              <pre className="pseudo" style={{ padding: '12px 16px', margin: 0 }}>{exp.pseudo.join('\n')}</pre>
            </>
          )}
          {tab === 'procedure' && (
            <>
              <h2>Procedure</h2>
              <ol className="proc">{exp.procedure.map((s, k) => <li key={k}>{s}</li>)}</ol>
              <div className="pager"><span /><button className="btn" onClick={() => choose('simulation')}>Go to simulation →</button></div>
            </>
          )}
          {tab === 'simulation' && (
            <>
              <h2>Simulation</h2>
              <Sim exp={exp} />
            </>
          )}
          {tab === 'code' && (<><h2>Code</h2><Code code={exp.code} /></>)}
          {tab === 'quiz' && (<><h2>Quiz</h2><Quiz exp={exp} /></>)}
          {tab === 'references' && (
            <>
              <h2>References</h2>
              <ol>{exp.refs.map((r) => <li key={r}>{r}</li>)}</ol>
            </>
          )}
        </article>
      </div>
      <div className="container pager">
        {prev ? <a className="btn light" href={`#/experiments/${prev.id}`}>← {prev.no}. {prev.title}</a> : <span />}
        {next ? <a className="btn light" href={`#/experiments/${next.id}`}>{next.no}. {next.title} →</a> : <span />}
      </div>
    </>
  );
}
