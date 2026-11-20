/* Saves quiz scores in the browser (localStorage). Fails silently if blocked. */
const KEY = 'vdsa-progress-v1';

export function loadProgress() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
export function saveScore(id, score, total) {
  try {
    const p = loadProgress();
    const best = p[id] && p[id].score > score ? p[id].score : score;
    p[id] = { score: best, total, at: Date.now() };
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch { /* storage blocked: ignore */ }
}
