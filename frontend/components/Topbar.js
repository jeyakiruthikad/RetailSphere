'use client';
import { usePathname } from 'next/navigation';
import { daily } from '@/lib/data';
import { day } from '@/lib/format';
import Icon from './Icon';

const names = { '/': 'Overview', '/stores': 'Stores', '/products': 'Products', '/time': 'Sales over time', '/alerts': 'Alerts', '/reports': 'Reports' };

export default function Topbar() {
  const path = usePathname().replace(/(.)\/$/, '$1');
  function toggle() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
  }
  return (
    <div className="topbar">
      <span className="crumb">RetailSphere / <b>{names[path] ?? 'Not found'}</b></span>
      <span className="period">{day(daily[0].name)} to {day(daily.at(-1).name)} 2026</span>
      <button type="button" className="themer" onClick={toggle} aria-label="Switch between light and dark theme" title="Light or dark theme">
        <Icon name="moon" className="to-dark" /><Icon name="sun" className="to-light" />
      </button>
    </div>
  );
}
