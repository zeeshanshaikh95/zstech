const NODES = [
  {
    x: 64,
    label: 'Enquiry',
    icon: (
      <>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M8 9h8M8 13h5" />
      </>
    ),
  },
  {
    x: 172,
    label: 'CRM',
    icon: (
      <>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </>
    ),
  },
  {
    x: 280,
    label: 'Booking',
    icon: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18M8 14h2M14 14h2" />
      </>
    ),
  },
  {
    x: 388,
    label: 'Invoice',
    icon: (
      <>
        <path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
  },
  {
    x: 496,
    label: 'Report',
    icon: (
      <>
        <path d="M3 3v18h18" />
        <path d="M7 16v-4M12 16V8M17 16v-7" />
      </>
    ),
  },
];

export default function AutomationFlow() {
  return (
    <div className="flow-visual" aria-hidden="true">
      <div className="flow-status">
        <span className="dot" />
        Live workflow
      </div>

      <svg className="flow-svg" viewBox="0 0 560 190" role="img" aria-label="Automated flow from enquiry to report">
        <defs>
          <filter id="flowGlow" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path className="flow-line" d="M64 84H496" />

        {NODES.map((node, i) => (
          <g key={node.label} transform={`translate(${node.x}, 84)`}>
            <circle
              className="flow-ring"
              r="25"
              style={{ animationDelay: `${i * 1.4}s` }}
            />
            <circle className="flow-node-bg" r="21" />
            <g className="flow-icon" transform="translate(-9,-9) scale(.75)">
              {node.icon}
            </g>
            <text className="flow-label" y="46" textAnchor="middle">
              {node.label}
            </text>
          </g>
        ))}

        <g className="flow-packet">
          <circle className="flow-halo" r="10" />
          <circle className="flow-dot" r="4.5" />
          <animateMotion dur="8s" repeatCount="indefinite" path="M64 84H496" />
        </g>
      </svg>
    </div>
  );
}
