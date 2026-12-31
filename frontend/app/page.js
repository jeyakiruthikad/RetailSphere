import Link from 'next/link';
import PageHead from '@/components/PageHead';
import Stats from '@/components/Stats';
import { Bars, Columns, Donut } from '@/components/Charts';
import * as d from '@/lib/data';
import { inr, num, short, day } from '@/lib/format';

export default function Overview() {
  const drops = d.daily.filter((r) => r.change !== null && r.change <= -10).length;
  const sold = d.units.reduce((s, r) => s + r.value, 0);
  const [best, low] = [d.stores[0], d.stores.at(-1)];
  return (
    <>
      <PageHead title="Overview">Store, product and time trends from the latest MapReduce run.</PageHead>
      <header className="hero">
        <div><p>Total revenue</p><strong>{inr(d.revenue)}</strong><Link href="/alerts">{drops ? `${drops} sales-drop alert(s)` : 'No day fell 10% or more'}</Link></div>
        <dl>
          <div><dt>Average per day</dt><dd>{short(d.revenue / d.daily.length)}</dd></div>
          <div><dt>Latest day vs previous</dt><dd>{d.daily.at(-1).change > 0 ? '+' : ''}{d.daily.at(-1).change?.toFixed(2)}%</dd></div>
        </dl>
      </header>
      <Stats items={[
        ['Transactions', num(d.transactions), `${num(Math.round(d.transactions / d.daily.length))} per day`, 'cart'],
        ['Average sale', inr(d.revenue / d.transactions), 'per transaction', 'money'],
        ['Units sold', num(sold), `${(sold / d.transactions).toFixed(1)} per transaction`, 'products'],
        ['Stores', d.stores.length, `${short(d.revenue / d.stores.length)} average`, 'stores'],
        ['Top store', best.name, short(best.value), 'up'],
        ['Lowest store', low.name, short(low.value), 'down'],
        ['Best seller', d.units[0].name, `${num(d.units[0].value)} units`, 'products'],
        ['Peak hour', d.peakHour.name, short(d.peakHour.value), 'clock'],
      ]} />
      <div className="grid">
        <section className="wide"><h2>Daily sales trend, {day(d.daily[0].name)} to {day(d.daily.at(-1).name)}</h2><Columns rows={d.daily} dates label="Revenue by day" /></section>
        <section><h2>Hourly sales</h2><Columns rows={d.hourly} label="Revenue by hour" /></section>
        <section><h2>Revenue by category</h2><Donut rows={d.categories} /></section>
        <section><h2>Top 5 stores</h2><Bars rows={d.stores.slice(0, 5)} max={best.value} /></section>
        <section><h2>Bottom 5 stores, same scale</h2><Bars rows={d.stores.slice(-5).reverse()} max={best.value} /></section>
        <section><h2>Top 5 products by units</h2><Bars rows={d.units.slice(0, 5)} unit="units" /></section>
        <section><h2>Top 5 products by revenue</h2><Bars rows={d.productRevenue.slice(0, 5)} /></section>
      </div>
    </>
  );
}
