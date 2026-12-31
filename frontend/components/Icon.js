const paths = {
  overview: 'M3 3h8v8H3zM13 3h8v5h-8zM13 12h8v9h-8zM3 15h8v6H3z',
  stores: 'M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-6h6v6',
  products: 'M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10',
  time: 'M3 3v18h18M7 15l4-5 4 3 5-7',
  alerts: 'M6 16V10a6 6 0 0112 0v6l2 2H4zM10 21h4',
  reports: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7',
  cart: 'M3 4h3l2 11h10l2-8H7M10 20h.01M17 20h.01',
  money: 'M7 5h11M7 9h11M8 5c7 0 7 9 0 9H7l8 7',
  up: 'M4 17l6-6 4 4 6-8M15 7h5v5',
  down: 'M4 7l6 6 4-4 6 8M15 17h5v-5',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l4 2',
  download: 'M12 4v11M7 11l5 5 5-5M5 20h14',
  sun: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19',
  moon: 'M20 14A8 8 0 1110 4a7 7 0 0010 10z',
};

export default function Icon({ name, className = '' }) {
  return <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>;
}
