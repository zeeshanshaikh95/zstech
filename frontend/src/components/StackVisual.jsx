const LAYERS = [
  { label: 'Websites', from: '#0a4f9e', to: '#0a74d8' },
  { label: 'Apps', from: '#0a74d8', to: '#2493ff' },
  { label: 'Extensions', from: '#2493ff', to: '#38d8f0' },
  { label: 'Systems', from: '#38d8f0', to: '#6fe6ff' },
  { label: 'Social & SEO', from: '#6fe6ff', to: '#bdf7ff' },
];

export default function StackVisual() {
  return (
    <div className="stack-visual" aria-hidden="true">
      <div className="stack-scene">
        <div className="stack-plates">
          {LAYERS.map((layer, index) => (
            <span
              className="stack-plate"
              key={layer.label}
              style={{
                '--i': index,
                '--from': layer.from,
                '--to': layer.to,
              }}
            />
          ))}
        </div>
      </div>

      <ul className="stack-labels">
        {LAYERS.map((layer) => (
          <li key={layer.label}>{layer.label}</li>
        ))}
      </ul>
    </div>
  );
}
