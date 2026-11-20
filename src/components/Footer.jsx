import { SITE } from '../config.js';
import { CATEGORIES } from '../data/experiments.js';

export default function Footer() {
  const d = SITE.developer;
  return (
    <footer className="footer">
      <div className="container grid">
        <div>
          <div className="fbrand">
            <img src={SITE.logo} alt="" />
            <div>
              <strong>{SITE.labName}</strong>
              <span>{SITE.collegeShort}, {SITE.university}</span>
            </div>
          </div>
          <p>An interactive virtual lab where {SITE.audience} can simulate core data structures and algorithms step by step, bridging theory and implementation.</p>
          <p><em>“{SITE.motto}”</em></p>
        </div>
        <div>
          <h5>Quick Links</h5>
          <ul>
            <li><a href="#/">Home</a></li>
            <li><a href="#/experiments">All Experiments</a></li>
            <li><a href="#/about">About the Lab</a></li>
            <li><a href="#/feedback">Feedback</a></li>
            <li><a href={SITE.collegeWebsite} target="_blank" rel="noreferrer">KJSCE Website ↗</a></li>
          </ul>
        </div>
        <div>
          <h5>Topics</h5>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c.name}><a href={`#/experiments?cat=${encodeURIComponent(c.name)}`}>{c.name}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h5>Contact</h5>
          <ul>
            <li>{SITE.department}</li>
            <li>{SITE.college}</li>
            <li>Vidyavihar, Mumbai – 400077</li>
            <li><a href={`mailto:${d.email}`}>{d.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="container bottom">
        <span>© {new Date().getFullYear()} {SITE.labName} · {SITE.department}, {SITE.collegeShort}</span>
        <span>Designed & developed by <a href={d.portfolio} target="_blank" rel="noreferrer">{d.name}</a> · <a href={d.github} target="_blank" rel="noreferrer">GitHub</a> · <a href={d.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></span>
      </div>
    </footer>
  );
}
