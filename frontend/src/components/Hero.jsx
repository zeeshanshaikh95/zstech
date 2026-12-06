const Check = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m20 6-11 11-5-5" />
  </svg>
);

const Arrow = () => (
  <span className="arr" aria-hidden="true">→</span>
);

const DAY = [
  {
    time: '07:12',
    title: 'New enquiry',
    detail: 'Blue Miror · bridal consultation',
    status: 'Booked',
  },
  {
    time: '09:40',
    title: 'Quote sent',
    detail: 'Health Harvest · 12-week plan',
    status: 'Opened',
  },
  {
    time: '11:05',
    title: 'Payment received',
    detail: 'Invoice #0231 · ₹18,000',
    status: 'Paid',
  },
  {
    time: '18:30',
    title: 'Reel published',
    detail: 'Glow by Parveen · new collection',
    status: '12.4k',
  },
  {
    time: '21:00',
    title: 'Laptop closed',
    detail: 'Nothing on fire',
    status: 'Offline',
    calm: true,
  },
];

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="pill">
            <span className="dot" aria-hidden="true" />
            ZS Tech · Hyderabad · Mumbai · India &amp; worldwide
          </span>

          <h1 className="hero-title">
            You built a business.<br />
            Not a <span className="serif">second job.</span>
          </h1>

          <p className="hero-sub">
            Websites, systems and social that carry the digital weight — so you
            can get back to the work only you can do.
          </p>

          <div className="hero-actions">
            <a href="/contact/" className="btn btn-primary">
              Start your next chapter <Arrow />
            </a>
            <a href="/process/" className="btn btn-ghost">
              See how it works
            </a>
          </div>

          <ul className="hero-points">
            <li><Check /> Websites that sell</li>
            <li><Check /> Systems that run</li>
            <li><Check /> Social that stays</li>
            <li><Check /> One team, start to finish</li>
          </ul>

          <a className="scroll-cue" href="#story">
            <span className="scroll-cue-track" aria-hidden="true">
              <span className="scroll-cue-dot" />
            </span>
            Scroll to the story
          </a>
        </div>

        <div className="day" role="img" aria-label="A calm business day running on ZS Tech systems: an enquiry is booked, a quote is opened, a payment is received, a reel is published, and the laptop is closed">
          <div className="day-glow" aria-hidden="true" />
          <div className="day-bar">
            <span className="code-dot" aria-hidden="true" />
            <span className="code-dot" aria-hidden="true" />
            <span className="code-dot" aria-hidden="true" />
            <span className="code-file">tuesday.log</span>
            <span className="code-branch">live</span>
          </div>

          <div className="day-head">
            <span className="day-kicker">A Tuesday, after ZS Tech</span>
            <p className="day-title">
              The business runs.<br />
              <span className="serif">You don&apos;t have to.</span>
            </p>
          </div>

          <ul className="day-list">
            {DAY.map((item, index) => (
              <li
                key={item.time}
                className={`day-row ${item.calm ? 'day-row--calm' : ''}`}
                style={{ animationDelay: `${420 + index * 90}ms` }}
              >
                <span className="day-time">{item.time}</span>
                <span className="day-dot" aria-hidden="true" />
                <span className="day-copy">
                  <b>{item.title}</b>
                  <span>{item.detail}</span>
                </span>
                <span className="day-status">{item.status}</span>
              </li>
            ))}
          </ul>

          <div className="code-foot">
            <span className="ok" aria-hidden="true" />
            <b>All systems running</b>
            <span className="sep" aria-hidden="true" />
            <span>You: offline</span>
          </div>
        </div>
      </div>
    </section>
  );
}
