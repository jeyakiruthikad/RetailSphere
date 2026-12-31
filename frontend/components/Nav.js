'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from './Icon';

const links = [['/', 'Overview', 'overview'], ['/stores', 'Stores', 'stores'], ['/products', 'Products', 'products'], ['/time', 'Sales over time', 'time'], ['/alerts', 'Alerts', 'alerts'], ['/reports', 'Reports', 'reports']];

export default function Nav() {
  const path = usePathname().replace(/(.)\/$/, '$1');
  return (
    <aside>
      <Link href="/" className="brand"><img src="/logo.svg" alt="" width="40" height="40" /><span>RetailSphere<small>Retail intelligence</small></span></Link>
      <nav aria-label="Main">
        {links.map(([href, label, icon]) => (
          <Link key={href} href={href} title={label} aria-current={path === href ? 'page' : undefined}>
            <Icon name={icon} /><span>{label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
