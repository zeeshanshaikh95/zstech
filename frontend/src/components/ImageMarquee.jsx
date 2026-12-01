const SHOTS = [
  {
    src: '/images/project-blue-miror.jpg',
    alt: 'Blue Miror salon website with treatment menu and booking',
    tag: 'Salon website',
    name: 'Blue Miror',
    meta: 'Live · Mira Road East',
    live: true,
  },
  {
    src: '/images/project-glow.jpg',
    alt: 'Glow by Parveen beauty store with herbal product photography',
    tag: 'Beauty store',
    name: 'Glow by Parveen',
    meta: 'Live · WhatsApp orders',
    live: true,
  },
  {
    src: '/images/system-dashboard.jpg',
    alt: 'ZS Tech admin dashboard with demo leads, projects and invoices',
    tag: 'Custom system',
    name: 'ZS Tech admin',
    meta: 'Demo data · real workflow',
    demo: true,
  },
  {
    src: '/images/social-salon.jpg',
    alt: 'Salon product shelf photography',
    tag: 'Social content',
    name: 'Salon feed',
    meta: 'Reels · carousels',
  },
  {
    src: '/images/social-face.jpg',
    alt: 'Skincare portrait used in social content',
    tag: 'Social content',
    name: 'Glow feed',
    meta: 'Reels · stories',
  },
  {
    src: '/images/social-glow.jpg',
    alt: 'Herbal beauty product flatlay',
    tag: 'Social content',
    name: 'Product stories',
    meta: 'Edits · covers',
  },
];

function Group({ hidden = false }) {
  return (
    <div className="shots-group" aria-hidden={hidden ? 'true' : undefined}>
      {SHOTS.map((shot) => (
        <article className="shot" key={`${shot.name}-${shot.tag}`}>
          <div className="shot-media">
            <img src={shot.src} alt={hidden ? '' : shot.alt} loading="eager" fetchPriority="low" decoding="async" />
            {shot.demo ? (
              <span className="shot-live shot-demo"><i />Demo</span>
            ) : shot.live ? (
              <span className="shot-live"><i />Live</span>
            ) : null}
          </div>
          <div className="shot-body">
            <span className="shot-tag">{shot.tag}</span>
            <strong>{shot.name}</strong>
            <span className="shot-meta">{shot.meta}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function ImageMarquee() {
  return (
    <section className="shots" aria-label="Recent websites, systems and social work">
      <div className="wrap shots-head">
        <span className="kicker">Live work</span>
        <span className="shots-note">Real sites. Real systems. Real content.</span>
      </div>
      <div className="shots-track">
        <Group />
        <Group hidden />
      </div>
    </section>
  );
}
