import Stats from '@/components/Stats';
import PageHead from '@/components/PageHead';
import { Columns } from '@/components/Charts';
import { daily, hourly } from '@/lib/data';
import { inr, day, short } from '@/lib/format';

const order = (rows) => [...rows].sort((a, b) => b.value - a.value);

export default function Time() {
  return (
    <>
      <PageHead title="Sales over time">Revenue by date and by hour of day.</PageHead>
      <Stats items={[
        ['Best day', day(order(daily)[0].name), short(order(daily)[0].value), 'up'],
        ['Weakest day', day(order(daily).at(-1).name), short(order(daily).at(-1).value), 'down'],
        ['Peak hour', order(hourly)[0].name, short(order(hourly)[0].value), 'clock'],
        ['Quietest hour', order(hourly).at(-1).name, short(order(hourly).at(-1).value), 'clock'],
      ]} />
      <section>
        <h2>Daily sales</h2><Columns rows={daily} dates label="Revenue by day" />
        <div className="scroll"><table>
          <thead><tr><th>Date</th><th>Revenue</th><th>Change</th></tr></thead>
          <tbody>{daily.map((r) => <tr key={r.name}><td>{day(r.name)}</td><td>{inr(r.value)}</td><td>{r.change === null ? 'First day' : <span className={r.change < 0 ? 'chip down' : 'chip'}>{`${r.change > 0 ? '+' : ''}${r.change.toFixed(2)}%`}</span>}</td></tr>)}</tbody>
        </table></div>
      </section>
      <section><h2>Hourly sales, all days combined</h2><Columns rows={hourly} label="Revenue by hour" /></section>
    </>
  );
}
