import { useState } from 'react';
import { SITE } from '../config.js';
import { EXPERIMENTS } from '../data/experiments.js';

/* Static-site feedback: opens the student's mail app with the message filled in. */
export default function Feedback() {
  const [form, setForm] = useState({ name: '', roll: '', exp: 'General', rating: 0, msg: '' });
  const set = (k, v) => setForm({ ...form, [k]: v });
  const send = (e) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nRoll no: ${form.roll}\nExperiment: ${form.exp}\nRating: ${form.rating}/5\n\n${form.msg}`;
    window.location.href = `mailto:${SITE.developer.email}?subject=${encodeURIComponent(`[${SITE.labName}] Feedback`)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <>
      <div className="page-head">
        <div className="container">
          <div className="crumbs"><a href="#/">Home</a> / Feedback</div>
          <h1>Feedback</h1>
          <p>Help us improve the lab. Found a bug or have an idea? Tell us.</p>
        </div>
      </div>
      <div className="container two" style={{ marginTop: 24 }}>
        <form className="card pad form" onSubmit={send}>
          <label className="field">Name<input required value={form.name} onChange={(e) => set('name', e.target.value)} /></label>
          <label className="field">Roll number (optional)<input value={form.roll} onChange={(e) => set('roll', e.target.value)} /></label>
          <label className="field">Experiment
            <select value={form.exp} onChange={(e) => set('exp', e.target.value)}>
              <option>General</option>
              {EXPERIMENTS.map((x) => <option key={x.id}>{x.no}. {x.title}</option>)}
            </select>
          </label>
          <div className="field">How useful was it?
            <div className="stars" role="radiogroup" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button type="button" key={n} className={n <= form.rating ? 'on' : ''} onClick={() => set('rating', n)} aria-label={`${n} star`}>★</button>
              ))}
            </div>
          </div>
          <label className="field">Message<textarea required rows="5" value={form.msg} onChange={(e) => set('msg', e.target.value)} /></label>
          <button className="btn" type="submit">Send feedback</button>
          <small style={{ color: 'var(--muted)' }}>This opens your email app with the message ready to send.</small>
        </form>
        <div className="card pad">
          <h3>Contact</h3>
          <p>{SITE.department}<br />{SITE.college}<br />{SITE.university}<br />Vidyavihar, Mumbai – 400077</p>
          <p>Email: <a href={`mailto:${SITE.developer.email}`}>{SITE.developer.email}</a></p>
        </div>
      </div>
    </>
  );
}
