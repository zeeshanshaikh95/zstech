import HeroCanvas from './HeroCanvas.jsx';

export default function LandingHero({ contact }) {
  return (
    <section className="lp-hero" id="hero">
      <div className="lp-hero-ambient" aria-hidden="true" />
      <div className="lp-hero-inner">
        <div className="lp-hero-kicker lp-hero-fade">
          <span className="lp-dot" aria-hidden="true" />
          ZS Tech · Digital studio · India &amp; worldwide
        </div>

        <div className="lp-hero-stage">
          <span className="lp-word lp-word-back" aria-hidden="true">DIGITAL</span>
          <HeroCanvas />
          <span className="lp-word lp-word-front" aria-hidden="true">PARTNER</span>
          <h1 className="sr-only">ZS Tech — your digital partner for websites, apps, systems and social media.</h1>
          <span className="lp-hero-index" aria-hidden="true">EST. 2021 · 20+ BUILDS</span>
        </div>

        <div className="lp-hero-foot">
          <p className="lp-hero-lead lp-hero-fade">
            We build the websites, apps and systems that carry the digital weight —
            so you can get back to the work only you can do.
          </p>
          <div className="lp-hero-actions lp-hero-fade">
            <a className="lp-btn lp-btn-dark" href="/contact/">
              Start a project <span aria-hidden="true">↗</span>
            </a>
            <a className="lp-btn lp-btn-line" href="/work/">
              See the work
            </a>
          </div>
          <div className="lp-hero-contact lp-hero-fade">
            <a href={contact?.whatsapp ?? 'https://wa.me/919869706422'} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${contact?.email ?? 'zstech103@gmail.com'}`}>
              {contact?.email ?? 'zstech103@gmail.com'}
            </a>
          </div>
        </div>

        <div className="lp-hero-marquee" aria-hidden="true">
          <div className="lp-hero-marquee-track">
            <span>Websites</span><i>✳</i><span>Business apps</span><i>✳</i><span>Custom systems</span><i>✳</i><span>Social media</span><i>✳</i><span>SEO &amp; growth</span><i>✳</i>
            <span>Websites</span><i>✳</i><span>Business apps</span><i>✳</i><span>Custom systems</span><i>✳</i><span>Social media</span><i>✳</i><span>SEO &amp; growth</span><i>✳</i>
          </div>
        </div>
      </div>
    </section>
  );
}
