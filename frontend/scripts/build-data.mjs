// Turns the MapReduce output (../results.txt) into JSON for the dashboard.
// Runs before every dev/build. Falls back to the committed copy if the parent folder is absent.
import { existsSync, readFileSync, writeFileSync, readdirSync, copyFileSync, mkdirSync } from 'node:fs';

const src = '../results.txt';
if (existsSync(src)) {
  const data = {};
  for (const line of readFileSync(src, 'utf8').split(/\r?\n/)) {
    if (!line.trim()) continue;
    const [key, value] = line.trim().split('\t');
    const [metric, name] = key.split('|');
    if (!name || !Number.isInteger(Number(value))) throw new Error(`Bad line in results.txt: ${line}`);
    (data[metric] ??= []).push({ name, value: Number(value) });
  }
  for (const m of ['STORE', 'PRODUCT', 'PRODUCT_REVENUE', 'CATEGORY', 'HOUR', 'DAY', 'TOTAL'])
    if (!data[m]) throw new Error(`results.txt has no ${m} rows`);
  writeFileSync('data/results.json', JSON.stringify(data));
}
if (existsSync('../reports')) {
  mkdirSync('public/reports', { recursive: true });
  for (const f of readdirSync('../reports')) copyFileSync(`../reports/${f}`, `public/reports/${f}`);
}
console.log('Dashboard data ready');
