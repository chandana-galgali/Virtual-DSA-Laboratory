export default function NotFound() {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '80px 0' }}>
      <h1 style={{ fontSize: 64, color: 'var(--brand)', margin: 0 }}>404</h1>
      <p>This page does not exist.</p>
      <a className="btn" href="#/">Back to home</a>
    </div>
  );
}
