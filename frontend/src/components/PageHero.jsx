export default function PageHero({ kicker, title, lead, actions }) {
  return (
    <header className="page-hero">
      <div className="wrap">
        <span className="kicker">{kicker}</span>
        <h1 className="page-title">{title}</h1>
        {lead ? <p className="page-lead">{lead}</p> : null}
        {actions ? <div className="page-actions">{actions}</div> : null}
      </div>
    </header>
  );
}
