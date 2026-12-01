import Reveal from './Reveal.jsx';
import StackVisual from './StackVisual.jsx';

const ICONS = {
  code: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  app: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6" y="2" width="12" height="20" rx="2.6" />
      <path d="M10 5h4" />
      <path d="M11 18.5h2" />
    </svg>
  ),
  extension: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8.5 3.5a2.5 2.5 0 0 1 5 0V5H17a1 1 0 0 1 1 1v3.5h1.5a2.5 2.5 0 0 1 0 5H18V18a1 1 0 0 1-1 1h-3.5v1.5a2.5 2.5 0 0 1-5 0V19H5a1 1 0 0 1-1-1v-3.5H5.5a2.5 2.5 0 0 0 0-5H4V6a1 1 0 0 1 1-1h3.5z" />
    </svg>
  ),
  systems: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1.6" />
      <rect x="14" y="3" width="7" height="7" rx="1.6" />
      <rect x="3" y="14" width="7" height="7" rx="1.6" />
      <rect x="14" y="14" width="7" height="7" rx="1.6" />
    </svg>
  ),
  social: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="18" cy="5" r="2.6" />
      <circle cx="6" cy="12" r="2.6" />
      <circle cx="18" cy="19" r="2.6" />
      <path d="m8.4 10.8 7.2-4.2M8.4 13.2l7.2 4.2" />
    </svg>
  ),
  devices: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="14" height="12" rx="2" />
      <path d="M6 20h6" />
      <path d="M9 16v4" />
      <rect x="17" y="9" width="5" height="11" rx="1.4" />
    </svg>
  ),
  growth: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="3 17 9 11 13 15 21 7" />
      <polyline points="15 7 21 7 21 13" />
    </svg>
  ),
};

export default function Services({ services, standalone = false }) {
  return (
    <section id="services" className="section">
      <div className="wrap">
        {!standalone ? (
          <Reveal className="sec-head sec-head--split">
            <div>
              <span className="kicker">Chapter 01 · The front door</span>
              <h2 className="sec-title">
                Make it easy<br />
                to <span className="serif">choose you.</span>
              </h2>
            </div>
            <p className="sec-sub">
              Your website, app or store is the first impression. We make it
              clear, fast and impossible to ignore — so the right customer knows
              they are in the right place.
            </p>
          </Reveal>
        ) : null}

        <div className="svc-grid">
          {services.map((svc, i) => (
            <Reveal key={svc.id} delay={i * 70}>
              <article className="card svc">
                <div className="svc-top">
                  <span className="svc-ico">{ICONS[svc.icon] ?? ICONS.code}</span>
                  <span className="svc-num">{svc.num}</span>
                </div>
                <h3>
                  <a href={`/services/${svc.id}/`}>{svc.title}</a>
                </h3>
                <p>{svc.description}</p>
                <div className="svc-tags">
                  {svc.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <a href={`/services/${svc.id}/`} className="textlink">
                  Explore service <span className="arr" aria-hidden="true">→</span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="stack-band" delay={120}>
          <div className="stack-copy">
            <span className="kicker">The complete stack</span>
            <h3>One team for every layer.</h3>
            <p>
              Websites, apps, extensions, custom systems, social media and SEO —
              designed to connect, not compete.
            </p>
            <a href="/systems/" className="textlink">
              See how it connects <span className="arr" aria-hidden="true">→</span>
            </a>
          </div>
          <StackVisual />
        </Reveal>
      </div>
    </section>
  );
}
