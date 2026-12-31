'use client';
import { useState } from 'react';
import { num, short, day } from '@/lib/format';

const formats = { money: short, units: (v) => `${num(v)} units` };

const Empty = () => <p className="state">No sales data yet. Run the MapReduce job and rebuild.</p>;

export function Bars({ rows, unit = 'money', max }) {
  if (!rows.length) return <Empty />;
  const top = max ?? Math.max(...rows.map((r) => r.value));
  const total = rows.reduce((sum, r) => sum + r.value, 0);
  return (
    <ol className="bars">
      {rows.map((r) => (
        <li key={r.name} tabIndex={0} data-tip={`${r.name}: ${formats[unit](r.value)}, ${((r.value / total) * 100).toFixed(1)}% of those shown`}>
          <span>{r.name}</span>
          <i><b style={{ width: `${(r.value / top) * 100}%` }} /></i>
          <em>{formats[unit](r.value)}</em>
        </li>
      ))}
    </ol>
  );
}

// Columns start at zero so differences are not exaggerated. Hover, tap or tab to read a value.
export function Columns({ rows, dates = false, label }) {
  const [active, setActive] = useState(null);
  if (!rows.length) return <Empty />;
  const max = Math.max(...rows.map((r) => r.value));
  const average = rows.reduce((sum, r) => sum + r.value, 0) / rows.length;
  const step = 10 ** Math.floor(Math.log10(max));
  const top = Math.ceil((max / step) * 2) / 2 * step; // rounded axis maximum
  const name = (n) => (dates ? day(n) : n);
  const signed = (v) => `${v > 0 ? '+' : ''}${v.toFixed(2)}%`;
  const tip = active === null ? null : rows[active];
  return (
    <figure>
      <figcaption><span><i className="key hi" />Highest</span><span><i className="key" />Other</span><span><i className="key avg" />Average {short(average)}</span></figcaption>
      <div className="plot">
        <div className="scale" aria-hidden="true"><span>{short(top)}</span><span>{short(top / 2)}</span><span>₹0</span></div>
        <div className="cols" role="group" aria-label={label} onMouseLeave={() => setActive(null)}>
          <hr style={{ bottom: `${(average / top) * 100}%` }} />
          {rows.map((r, i) => (
            <button key={r.name} type="button" className={r.value === max ? 'hi' : ''}
              aria-label={`${name(r.name)}: ${short(r.value)}`} onBlur={() => setActive(null)}
              onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
              <b style={{ height: `${(r.value / top) * 100}%` }} />
            </button>
          ))}
          {tip && (
            <div className="tip" role="status" style={{ left: `${((active + 0.5) / rows.length) * 100}%`, transform: `translateX(-${((active + 0.5) / rows.length) * 100}%)` }}>
              <strong>{name(tip.name)}: {short(tip.value)}</strong>
              <span>{signed((tip.value / average - 1) * 100)} vs average</span>
              {tip.change != null && <span>{signed(tip.change)} vs previous day</span>}
            </div>
          )}
        </div>
      </div>
      <div className="axis"><span>{name(rows[0].name)}</span><span>{name(rows.at(-1).name)}</span></div>
    </figure>
  );
}

const shades = ['#1b95b5', '#e8a23a', '#7c6ee6', '#2fae7a', '#e0607a'];

export function Donut({ rows }) {
  const [active, setActive] = useState(0);
  const total = rows.reduce((sum, r) => sum + r.value, 0);
  const share = (v) => (v / total) * 100;
  if (!total) return <Empty />;
  let start = 0;
  return (
    <div className="donut">
      <div>
        <svg viewBox="0 0 42 42" aria-hidden="true">
          {rows.map((r, i) => {
            const offset = -start;
            start += share(r.value);
            return <circle key={r.name} cx="21" cy="21" r="16" pathLength="100" stroke={shades[i % 5]}
              className={i === active ? 'on' : ''} strokeDasharray={`${share(r.value)} 100`} strokeDashoffset={offset}
              onMouseEnter={() => setActive(i)} />;
          })}
        </svg>
        <p><strong>{share(rows[active].value).toFixed(1)}%</strong>{rows[active].name}</p>
      </div>
      <ul>
        {rows.map((r, i) => (
          <li key={r.name}>
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <i style={{ background: shades[i % 5] }} />{r.name}<small>{share(r.value).toFixed(1)}%</small><b>{short(r.value)}</b>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
