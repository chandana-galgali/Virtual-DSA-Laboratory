import { useState } from 'react';
import { SITE } from '../config.js';
import { EXPERIMENTS, CATEGORIES } from '../data/experiments.js';

export default function Header({ path }) {
  const [open, setOpen] = useState(false);
  const is = (p) => (p === '/' ? path === '/' : path.startsWith(p));
  const close = () => setOpen(false);

  return (
    <header>
      <a className="skip" href="#main">Skip to content</a>
      <div className="topbar">
        <div className="container">
          <span>{SITE.college} · {SITE.university}</span>
          <span className="right">{SITE.department} · <a href={SITE.collegeWebsite} target="_blank" rel="noreferrer">kjsce.somaiya.edu ↗</a></span>
        </div>
      </div>
      <nav className="navbar" aria-label="Main">
        <div className="container">
          <a className="brand" href="#/" onClick={close}>
            <img src={SITE.logo} alt={`${SITE.university} logo`} />
            <span>
              <strong>{SITE.labName}</strong>
              <small>{SITE.collegeShort} · {SITE.department}</small>
            </span>
          </a>
          <button className="nav-toggle" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
          <ul className={`nav-links ${open ? 'open' : ''}`}>
            <li><a href="#/" className={is('/') ? 'active' : ''} onClick={close}>Home</a></li>
            <li>
              <a href="#/experiments" className={is('/experiments') ? 'active' : ''} onClick={close}>Experiments ▾</a>
              <div className="dropdown">
                {CATEGORIES.map((c) => (
                  <div key={c.name}>
                    <h6>{c.name}</h6>
                    {EXPERIMENTS.filter((e) => e.cat === c.name).map((e) => (
                      <a key={e.id} href={`#/experiments/${e.id}`} onClick={close}>{e.no}. {e.title}</a>
                    ))}
                  </div>
                ))}
              </div>
            </li>
            <li><a href="#/about" className={is('/about') ? 'active' : ''} onClick={close}>About</a></li>
            <li><a href="#/feedback" className={is('/feedback') ? 'active' : ''} onClick={close}>Feedback</a></li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
