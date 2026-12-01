const Check = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m20 6-11 11-5-5" />
  </svg>
);

const Arrow = () => (
  <span className="arr" aria-hidden="true">→</span>
);

const CODE = [
  <div key="1"><span className="t-c">{'// zstech.config.ts'}</span></div>,
  <div key="2"><span className="t-k">export const</span> project <span className="t-p">=</span> {'{'}</div>,
  <div key="3">{'  '}client<span className="t-p">:</span> <span className="t-s">"your-brand"</span><span className="t-p">,</span></div>,
  <div key="4">{'  '}build<span className="t-p">:</span> [<span className="t-s">"websites"</span><span className="t-p">,</span> <span className="t-s">"apps"</span><span className="t-p">,</span> <span className="t-s">"extensions"</span><span className="t-p">,</span> <span className="t-s">"systems"</span>]<span className="t-p">,</span></div>,
  <div key="5">{'  '}stack<span className="t-p">:</span> [<span className="t-s">"react"</span><span className="t-p">,</span> <span className="t-s">"node"</span><span className="t-p">,</span> <span className="t-s">"react-native"</span>]<span className="t-p">,</span></div>,
  <div key="6">{'  '}goals<span className="t-p">:</span> [<span className="t-s">"fast"</span><span className="t-p">,</span> <span className="t-s">"beautiful"</span><span className="t-p">,</span> <span className="t-s">"automated"</span>]<span className="t-p">,</span></div>,
  <div key="7">{'}'}<span className="t-p">;</span></div>,
  <div key="8">&nbsp;</div>,
  <div key="9"><span className="t-k">export async function</span> <span className="t-f">launch</span><span className="t-p">()</span> {'{'}</div>,
  <div key="10">{'  '}<span className="t-k">await</span> <span className="t-f">design</span><span className="t-p">(</span>project<span className="t-p">);</span>{'      '}<span className="t-c">// no templates</span></div>,
  <div key="11">{'  '}<span className="t-k">await</span> <span className="t-f">build</span><span className="t-p">({'{'}</span> quality<span className="t-p">:</span> <span className="t-n">100</span> <span className="t-p">{'}'});</span></div>,
  <div key="12">{'  '}<span className="t-k">return</span> <span className="t-s">"systems that work"</span><span className="t-p">;</span></div>,
  <div key="13">{'}'}</div>,
];

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="pill">
            <span className="dot" aria-hidden="true" />
            Hyderabad · Mumbai · India &amp; worldwide
          </span>

          <h1 className="hero-title">
            Websites, apps<br />
            &amp; systems that<br />
            <span className="serif">work.</span>
          </h1>

          <p className="hero-sub">
            We design and build websites, business apps, extensions and custom
            software for businesses in Hyderabad, Mumbai, across India and
            internationally — then run the social media and SEO that keeps it
            all growing. No templates, no bloat.
          </p>

          <div className="hero-actions">
            <a href="/contact/" className="btn btn-primary">
              Start a project <Arrow />
            </a>
            <a href="/work/" className="btn btn-ghost">
              See our work
            </a>
          </div>

          <ul className="hero-points">
            <li><Check /> Websites &amp; apps</li>
            <li><Check /> Custom systems</li>
            <li><Check /> Social &amp; SEO</li>
            <li><Check /> Support after launch</li>
            <li><Check /> India &amp; worldwide</li>
          </ul>
        </div>

        <div className="code" role="img" aria-label="Code sample showing a ZS Tech project configuration for websites, apps, extensions and systems">
          <div className="code-glow" aria-hidden="true" />
          <div className="code-bar">
            <span className="code-dot" aria-hidden="true" />
            <span className="code-dot" aria-hidden="true" />
            <span className="code-dot" aria-hidden="true" />
            <span className="code-file">zstech.config.ts</span>
            <span className="code-branch">main</span>
          </div>
          <div className="code-body" aria-hidden="true">
            <div className="code-lines">
              {CODE.map((_, i) => <div key={i}>{i + 1}</div>)}
            </div>
            <div className="code-src">{CODE}</div>
          </div>
          <div className="code-foot">
            <span className="ok" aria-hidden="true" />
            <b>Build passed</b>
            <span className="sep" aria-hidden="true" />
            <span>1.2s</span>
            <span className="sep" aria-hidden="true" />
            <span>Lighthouse 100</span>
          </div>
        </div>
      </div>
    </section>
  );
}
