'use client';
import { useState } from 'react';
import PageHead from '@/components/PageHead';
import Stats from '@/components/Stats';
import { Bars } from '@/components/Charts';
import { stores, revenue } from '@/lib/data';
import { inr, short } from '@/lib/format';

const average = revenue / stores.length;
const ranked = stores.map((s, i) => ({ ...s, rank: i + 1 }));
const groups = [['all', 'All'], ['above', 'Above average'], ['below', 'Below average']];

export default function Stores() {
  const [q, setQ] = useState('');
  const [group, setGroup] = useState('all');
  const [sort, setSort] = useState({ key: 'rank', dir: 1 });
  const found = ranked
    .filter((s) => s.name.includes(q.trim().toUpperCase()))
    .filter((s) => group === 'all' || (group === 'above') === s.value >= average)
    .sort((a, b) => sort.dir * (sort.key === 'name' ? a.name.localeCompare(b.name) : a[sort.key] - b[sort.key]));
  const Th = ({ k, children }) => (
    <th aria-sort={sort.key === k ? (sort.dir > 0 ? 'ascending' : 'descending') : 'none'}>
      <button type="button" onClick={() => setSort({ key: k, dir: sort.key === k ? -sort.dir : 1 })}>{children} {sort.key === k ? (sort.dir > 0 ? '▲' : '▼') : ''}</button>
    </th>
  );
  return (
    <>
      <PageHead title="Store revenue">Compare the strongest and weakest stores, or look one up.</PageHead>
      <Stats items={[
        ['Highest', stores[0].name, short(stores[0].value), 'up'],
        ['Lowest', stores.at(-1).name, short(stores.at(-1).value), 'down'],
        ['Average store', short(average), `${stores.filter((s) => s.value >= average).length} at or above`, 'stores'],
        ['Highest vs lowest', `${(stores[0].value / stores.at(-1).value).toFixed(2)}×`, 'revenue ratio', 'money'],
      ]} />
      <div className="grid">
        <section><h2>Top 10 stores</h2><Bars rows={stores.slice(0, 10)} max={stores[0].value} /></section>
        <section><h2>Bottom 10 stores, same scale</h2><Bars rows={stores.slice(-10).reverse()} max={stores[0].value} /></section>
      </div>
      <section>
        <h2>Store ranking</h2>
        <div className="filters">
          <label>Find a store <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="S155" /></label>
          <p className="toggle">{groups.map(([k, t]) => <button key={k} type="button" aria-pressed={group === k} onClick={() => setGroup(k)}>{t}</button>)}</p>
          <span role="status">{found.length} of {stores.length} stores</span>
        </div>
        <div className="scroll">
          <table>
            <thead><tr><Th k="rank">Rank</Th><Th k="name">Store</Th><Th k="value">Revenue</Th><th>Share</th></tr></thead>
            <tbody>
              {found.map((s) => <tr key={s.name}><td><span className="rank">{s.rank}</span></td><td>{s.name}</td><td>{inr(s.value)}</td><td>{((s.value / revenue) * 100).toFixed(2)}%</td></tr>)}
              {!found.length && <tr><td colSpan="4" className="state">No store matches these filters. <button type="button" className="btn" onClick={() => { setQ(''); setGroup('all'); }}>Clear search</button></td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
