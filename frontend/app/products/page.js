'use client';
import Stats from '@/components/Stats';
import PageHead from '@/components/PageHead';
import { useState } from 'react';
import { Bars, Donut } from '@/components/Charts';
import { units, productRevenue, categories, revenue } from '@/lib/data';
import { inr, num, short } from '@/lib/format';

const earned = Object.fromEntries(productRevenue.map((r) => [r.name, r.value]));

export default function Products() {
  const [mode, setMode] = useState('units');
  return (
    <>
      <PageHead title="Products and categories">See what sells by volume and what earns by value.</PageHead>
      <Stats items={[
        ['Best seller', units[0].name, `${num(units[0].value)} units`, 'up'],
        ['Highest earning', productRevenue[0].name, short(productRevenue[0].value), 'money'],
        ['Top category', categories[0].name, `${((categories[0].value / revenue) * 100).toFixed(1)}% of revenue`, 'products'],
        ['Catalogue', units.length, `products in ${categories.length} categories`, 'cart'],
      ]} />
      <div className="grid">
        <section>
          <h2>Product sales</h2>
          <p className="toggle">
            {[['units', 'Units sold'], ['money', 'Revenue']].map(([k, t]) => <button key={k} type="button" aria-pressed={mode === k} onClick={() => setMode(k)}>{t}</button>)}
          </p>
          <Bars rows={mode === 'units' ? units : productRevenue} unit={mode} />
        </section>
        <section><h2>Revenue by category</h2><Donut rows={categories} /></section>
      </div>
      <section>
        <h2>Product performance</h2>
        <div className="scroll"><table>
          <thead><tr><th>Product</th><th>Units</th><th>Revenue</th><th>Revenue per unit</th></tr></thead>
          <tbody>{units.map((r) => <tr key={r.name}><td>{r.name}</td><td>{num(r.value)}</td><td>{inr(earned[r.name])}</td><td>{inr(earned[r.name] / r.value)}</td></tr>)}</tbody>
        </table></div>
      </section>
    </>
  );
}
