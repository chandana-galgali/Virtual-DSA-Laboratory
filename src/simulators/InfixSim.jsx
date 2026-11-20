import { useEffect, useState } from 'react';
import { infixToPostfix, evaluatePostfix } from '../dsa/infix.js';
import { useStepPlayer, PlayerControls, Pseudocode, Message } from '../components/StepPlayer.jsx';

const SAMPLES = ['A+B*(C-D)/E', '(A+B)*(C-D)', 'A*B+C*D', 'A^B^C', '(12+3)*4-6/2', '5+6*2-8/4'];

export default function InfixSim({ exp }) {
  const [expr, setExpr] = useState(SAMPLES[0]);
  const [mode, setMode] = useState('convert');
  const p = useStepPlayer();

  const convert = (e = expr) => { setMode('convert'); p.load(infixToPostfix(e)); };
  useEffect(() => { convert(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const evaluate = () => {
    const conv = infixToPostfix(expr);
    const last = conv[conv.length - 1];
    if (!last.done) { p.load(conv); return; }
    if (last.out.some((t) => !/^[0-9]+$/.test(t))) {
      p.load([{ ...last, rows: [], err: true, m: 'Evaluation needs numbers only, e.g. (12+3)*4-6/2.' }]);
      return;
    }
    setMode('eval');
    p.load(evaluatePostfix(last.out), true);
  };

  const f = p.frame;
  return (
    <div className="sim">
      <div className="sim-toolbar">
        <label className="field grow">Infix expression
          <input className="grow" value={expr} onChange={(e) => setExpr(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && convert()} aria-label="Infix expression" />
        </label>
        <button className="btn" onClick={() => convert()}>Convert</button>
        <button className="btn ghost" onClick={evaluate}>Evaluate (numbers)</button>
        <select aria-label="Sample expressions" defaultValue="" onChange={(e) => { if (e.target.value) { setExpr(e.target.value); convert(e.target.value); } e.target.value = ''; }}>
          <option value="">Samples…</option>
          {SAMPLES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="sim-main">
        <div className="sim" style={{ alignContent: 'start' }}>
          <Message frame={f} />
          <div className="stage">
            {f && (
              <>
                <div className="tokens" aria-label="Input symbols">
                  {f.tokens.map((t, k) => <span key={k} className={k === f.i ? 'cur' : k < f.i ? 'past' : ''}>{t}</span>)}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr', gap: 14 }}>
                  <div>
                    <h6 style={{ margin: '0 0 6px', fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase' }}>Stack</h6>
                    <div className="mini-stack">{f.stack.map((s, k) => <span key={k}>{s}</span>)}</div>
                    {!f.stack.length && <em style={{ fontSize: 12, color: 'var(--muted)' }}>empty</em>}
                  </div>
                  <div style={{ maxHeight: 300, overflow: 'auto' }}>
                    <table className="itable">
                      <thead><tr><th>#</th><th>Symbol</th><th>Action</th><th>Stack</th>{mode === 'convert' && <th>Postfix output</th>}</tr></thead>
                      <tbody>
                        {f.rows.map((r, k) => (
                          <tr key={k} className={k === f.rows.length - 1 ? 'last' : ''}>
                            <td>{k + 1}</td><td className="mono">{r.sym}</td><td>{r.action}</td><td className="mono">{r.stack}</td>{mode === 'convert' && <td className="mono">{r.out}</td>}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </div>
          <PlayerControls p={p} />
        </div>
        <div className="side-panels">
          <Pseudocode lines={exp.pseudo} active={f ? f.l : -1} />
          <div className="panel">
            <h6>Precedence</h6>
            <div className="counters"><span><b>^</b> (3, right)</span><span><b>* / %</b> (2)</span><span><b>+ −</b> (1)</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
