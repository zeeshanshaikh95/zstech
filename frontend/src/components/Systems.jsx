import Reveal from './Reveal.jsx';
import AutomationFlow from './AutomationFlow.jsx';

const ICONS = {
  calendar: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="16" rx="2.4" />
      <path d="M8 2.5v4M16 2.5v4M3 9.5h18" />
      <path d="M8 13h2M14 13h2M8 17h2M14 17h2" />
    </svg>
  ),
  users: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
      <path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M17.5 14.6a5.5 5.5 0 0 1 3 5.4" />
    </svg>
  ),
  box: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 8.2 12 3 3 8.2v7.6L12 21l9-5.2z" />
      <path d="m3 8.2 9 5.1 9-5.1M12 13.3V21" />
      <path d="m7.5 5.6 9 5.1" />
    </svg>
  ),
  gear: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3.2" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.35a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.65 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.65 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.65h.08A1.7 1.7 0 0 0 10.11 3.1V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15.14 4.65a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.5 9v.08a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09A1.7 1.7 0 0 0 19.4 15z" />
    </svg>
  ),
  chart: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 3v18h18" />
      <rect x="7" y="12" width="3" height="6" rx="0.8" />
      <rect x="12.5" y="8" width="3" height="10" rx="0.8" />
      <rect x="18" y="5" width="3" height="13" rx="0.8" />
    </svg>
  ),
  bolt: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12z" />
    </svg>
  ),
};

export default function Systems({ systems, standalone = false }) {
  return (
    <section id="systems" className="section">
      <div className="wrap">
        {!standalone ? (
          <Reveal className="sec-head sec-head--split">
            <div>
              <span className="kicker">Custom software</span>
              <h2 className="sec-title">
                Systems built around<br />
                <span className="serif">your business.</span>
              </h2>
            </div>
            <p className="sec-sub">
              Off-the-shelf tools force you to work their way. We build the
              booking, CRM, inventory, billing and automation systems your team
              actually needs — connected to the tools you already use.
            </p>
          </Reveal>
        ) : null}

        <div className="sys-grid">
          {systems.map((item, i) => (
            <Reveal key={item.title} delay={i * 60}>
              <article className="card sys">
                <span className="sys-ico">{ICONS[item.icon] ?? ICONS.gear}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="flow-panel" delay={120}>
          <div className="flow-copy">
            <span className="kicker">One connected flow</span>
            <h3>From first enquiry to paid invoice.</h3>
            <p>
              Every lead, booking, payment and report moves through one system
              — no copy-paste, no lost paperwork, no end-of-day admin.
            </p>
            <a href="/contact/" className="btn btn-primary">
              Map my workflow <span className="arr" aria-hidden="true">→</span>
            </a>
            <p className="flow-note">
              Something not on the list? If your team runs it on paper or in
              spreadsheets, we will build it.
            </p>
            <a className="textlink flow-link" href="/services/custom-systems/">
              Explore custom systems <span className="arr" aria-hidden="true">→</span>
            </a>
          </div>
          <AutomationFlow />
        </Reveal>
      </div>
    </section>
  );
}
