export default function Marquee({ items = [] }) {
  const group = (hidden = false) => (
    <div className="marquee-group" aria-hidden={hidden ? 'true' : undefined}>
      {items.map((item, i) => (
        <span className="marquee-item" key={`${item}-${i}`}>
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee" aria-label="What we build">
      <div className="marquee-track">
        {group()}
        {group(true)}
      </div>
    </div>
  );
}
