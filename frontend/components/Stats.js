import Icon from './Icon';

export default function Stats({ items }) {
  return (
    <dl className="stats">
      {items.map(([label, value, note, icon]) => (
        <div key={label}><Icon name={icon} /><dt>{label}</dt><dd>{value}<small>{note}</small></dd></div>
      ))}
    </dl>
  );
}
