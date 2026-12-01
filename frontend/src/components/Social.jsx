import Reveal from './Reveal.jsx';

const TILES = [
  { label: 'Reel', className: 't1', img: '/images/social-salon.jpg' },
  { className: 't2', img: '/images/social-glow-soap.jpg' },
  { className: 't3', img: '/images/social-hair.jpg' },
  { label: 'Carousel', className: 't4', img: '/images/social-glow-oil.jpg' },
  { className: 't5', img: '/images/social-glow-spa.jpg' },
  { className: 't6', img: '/images/social-bm-shelf.jpg' },
  { label: 'Story', className: 't7', img: '/images/social-face.jpg' },
  { className: 't8', img: '/images/social-glow.jpg' },
  { className: 't9', img: '/images/social-bm-bottles.jpg' },
];

export default function Social({ social, standalone = false }) {
  const items = social?.items ?? [];
  const plan = social?.plan ?? [];
  const results = social?.results ?? [];

  return (
    <section id="social" className="section">
      <div className="wrap social-grid">
        <div className="social-copy">
          {!standalone ? (
            <>
              <span className="kicker">Chapter 04 · The momentum</span>
              <h2 className="sec-title">
                Stay in the story<br />
                <span className="serif">after they leave.</span>
              </h2>
              <p className="sec-sub">
                A website gets them to the door. Social keeps you in their feed.
                We plan, create and post the whole thing.
              </p>
            </>
          ) : null}

          <div className="social-list">
            {items.map((item) => (
              <div className="social-item" key={item.num}>
                <span className="n">{item.num}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>

          <a href="/contact/" className="btn btn-primary social-cta">
            Get a social plan <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>

        <Reveal className="social-visual">
          <div className="phone" aria-hidden="true">
            <div className="phone-screen">
              <div className="phone-head">
                <span className="phone-av">YB</span>
                <span>
                  <span className="phone-name">@yourbrand</span>
                  <span className="phone-sub">Managed by ZS Tech</span>
                </span>
                <span className="phone-more">•••</span>
              </div>

              <div className="phone-stats">
                <span><b>128</b> posts</span>
                <span><b>4.2k</b> followers</span>
                <span><b>7</b> highlights</span>
              </div>

              <div className="phone-grid">
                {TILES.map((tile) => (
                  <span key={tile.className} className={`tile ${tile.className}`}>
                    <img src={tile.img} alt="" loading="lazy" decoding="async" />
                    {tile.label ? <em>{tile.label}</em> : null}
                  </span>
                ))}
              </div>

              <div className="phone-foot">
                <span className="dot" />
                Next post · Today 6:30 pm
              </div>
            </div>
          </div>

          <div className="plan-card" aria-hidden="true">
            <span className="plan-title">Sample month</span>
            {plan.map((row) => (
              <span className="plan-row" key={row.label}>
                <span>{row.label}</span>
                <b>{row.value}</b>
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      {results.length ? (
        <div className="wrap">
          <Reveal className="social-results" delay={120}>
            <div className="social-results-head">
              <div>
                <span className="kicker">Recent results</span>
                <h3>Views that actually moved.</h3>
              </div>
              <p>
                Real accounts, real content systems — not vanity metrics.
              </p>
            </div>

            <div className="social-results-grid">
              {results.map((result) => (
                <article className="social-result-card" key={result.client}>
                  <span className="sr-client">{result.client}</span>
                  <strong className="sr-value">{result.value}</strong>
                  <span className="sr-label">{result.label}</span>
                  <span className="sr-period">{result.period}</span>
                  <p>{result.detail}</p>
                  <div className="sr-tags">
                    {result.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      ) : null}
    </section>
  );
}
