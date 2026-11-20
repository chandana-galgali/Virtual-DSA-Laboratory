import { useEffect, useState, useCallback } from 'react';

const DELAYS = [1600, 1100, 750, 480, 260, 110];

/*
 * useStepPlayer — plays a list of frames like a video.
 * load(frames, autoplay) replaces the frames; next/prev/play/pause/reset control playback.
 */
export function useStepPlayer(initial = []) {
  const [frames, setFrames] = useState(initial);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(2);

  useEffect(() => {
    if (!playing) return undefined;
    if (i >= frames.length - 1) { setPlaying(false); return undefined; }
    const t = setTimeout(() => setI((x) => Math.min(x + 1, frames.length - 1)), DELAYS[speed]);
    return () => clearTimeout(t);
  }, [playing, i, frames, speed]);

  const load = useCallback((f, autoplay = false) => {
    setFrames(f);
    setI(0);
    setPlaying(autoplay && f.length > 1);
  }, []);

  return {
    frame: frames[i],
    frames,
    i,
    total: frames.length,
    playing,
    speed,
    setSpeed,
    load,
    play: () => { if (i >= frames.length - 1) setI(0); setPlaying(true); },
    pause: () => setPlaying(false),
    next: () => { setPlaying(false); setI((x) => Math.min(x + 1, frames.length - 1)); },
    prev: () => { setPlaying(false); setI((x) => Math.max(x - 1, 0)); },
    reset: () => { setPlaying(false); setI(0); },
    end: () => { setPlaying(false); setI(frames.length - 1); },
    seek: (k) => { setPlaying(false); setI(Math.max(0, Math.min(k, frames.length - 1))); },
  };
}

export function PlayerControls({ p }) {
  const pct = p.total > 1 ? (p.i / (p.total - 1)) * 100 : 100;
  return (
    <div className="player">
      <button className="btn light sm" onClick={p.reset} title="Reset to first step" aria-label="Reset">⏮</button>
      <button className="btn light sm" onClick={p.prev} disabled={p.i === 0} title="Previous step" aria-label="Previous step">◀ Prev</button>
      {p.playing
        ? <button className="btn sm" onClick={p.pause} aria-label="Pause">⏸ Pause</button>
        : <button className="btn sm" onClick={p.play} disabled={p.total < 2} aria-label="Play">▶ Play</button>}
      <button className="btn light sm" onClick={p.next} disabled={p.i >= p.total - 1} title="Next step" aria-label="Next step">Next ▶</button>
      <button className="btn light sm" onClick={p.end} title="Jump to last step" aria-label="Jump to end">⏭</button>
      <div
        className="prog"
        role="slider"
        aria-label="Progress"
        aria-valuemin={1}
        aria-valuemax={p.total}
        aria-valuenow={p.i + 1}
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          p.seek(Math.round(((e.clientX - r.left) / r.width) * (p.total - 1)));
        }}
      >
        <span style={{ width: `${pct}%` }} />
      </div>
      <span className="count">Step {p.total ? p.i + 1 : 0}/{p.total}</span>
      <label>Speed <input type="range" min="0" max="5" value={p.speed} onChange={(e) => p.setSpeed(+e.target.value)} /></label>
    </div>
  );
}

export function Pseudocode({ lines, active, title = 'Pseudocode' }) {
  const on = Array.isArray(active) ? active : [active];
  return (
    <div className="pseudo">
      <h6>{title}</h6>
      {lines.map((ln, k) => (
        <div key={k} className={on.includes(k) ? 'on' : ''}>{ln}</div>
      ))}
    </div>
  );
}

export function Message({ frame }) {
  if (!frame) return <div className="msg">Ready.</div>;
  const cls = frame.err ? 'err' : frame.ok || frame.done || frame.f !== undefined || frame.found !== undefined ? 'ok' : '';
  return <div className={`msg ${cls}`} aria-live="polite">{frame.m}</div>;
}
