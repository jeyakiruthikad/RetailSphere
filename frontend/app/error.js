'use client';
export default function Error({ reset }) {
  return (
    <div role="alert" className="state">
      <h1>This page couldn’t be shown</h1>
      <p>Try again. If it keeps failing, reload the site.</p>
      <button type="button" className="btn" onClick={reset}>Try again</button>
    </div>
  );
}
