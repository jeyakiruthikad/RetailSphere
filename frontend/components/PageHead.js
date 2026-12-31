export default function PageHead({ title, children }) {
  return <header className="head"><h1>{title}</h1><p>{children}</p></header>;
}
