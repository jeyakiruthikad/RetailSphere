'use client';
import Stats from '@/components/Stats';
import PageHead from '@/components/PageHead';
import { useState } from 'react';
import { daily } from '@/lib/data';
import { inr, day } from '@/lib/format';

export default function Alerts() {
  const [limit, setLimit] = useState(10);
  const hits = daily.filter((r) => r.change !== null && r.change <= -limit);
  const worst = Math.min(...daily.slice(1).map((r) => r.change));
  return (
    <>
      <PageHead title="Sales-drop alerts">Day-over-day falls in total revenue.</PageHead>
      <Stats items={[
        ['Alerts', hits.length, `at a ${limit}% threshold`, 'alerts'],
        ['Largest fall', `${Math.abs(worst).toFixed(2)}%`, 'day over day', 'down'],
        ['Comparisons', daily.length - 1, 'consecutive days', 'time'],
      ]} />
      <section>
        <label>Alert when a day falls by at least {limit}% <input type="range" min="0.5" max="15" step="0.5" value={limit} onChange={(e) => setLimit(Number(e.target.value))} /></label>
        <p>The project’s rule is 10%. The largest actual fall is {Math.abs(worst).toFixed(2)}%.</p>
        <div aria-live="polite">
          {hits.length ? hits.map((r) => <p className="alert" key={r.name}>{day(r.name)}: sales fell {Math.abs(r.change).toFixed(2)}% to {inr(r.value)}</p>)
            : <p className="ok">No day fell by {limit}% or more.</p>}
        </div>
      </section>
      <section>
        <h2>Day-over-day change</h2>
        <ul className="changes">
          {daily.slice(1).map((r) => <li key={r.name}>{day(r.name)}<span className={r.change < 0 ? 'chip down' : 'chip'}>{r.change > 0 ? '+' : ''}{r.change.toFixed(2)}%</span></li>)}
        </ul>
      </section>
    </>
  );
}
