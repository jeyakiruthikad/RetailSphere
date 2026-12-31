import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="state">
      <h1>Page not found</h1>
      <p>There’s no page at this address.</p>
      <Link className="btn" href="/">Go to Overview</Link>
    </div>
  );
}
