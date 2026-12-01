import Reveal from './Reveal.jsx';

export default function Entity({ contact }) {
  return (
    <section id="about" className="section entity" aria-labelledby="entity-title">
      <div className="wrap entity-grid">
        <Reveal>
          <span className="kicker">About ZS Tech</span>
          <h2 className="sec-title" id="entity-title">
            A digital studio for{' '}
            <span className="serif">growing businesses.</span>
          </h2>
        </Reveal>

        <Reveal delay={80} className="entity-copy">
          <p>
            ZS Tech is a web development and custom software studio based in
            Hyderabad, Telangana, India. We build websites, business apps,
            browser extensions and custom systems for businesses in Hyderabad,
            Mumbai, across India and internationally.
          </p>
          <p>
            Led by Shaikh Zeeshan, we work as an extension of your team — from
            the first wireframe to launch, training and ongoing support. No
            templates, no bloated retainers and no jargon.
          </p>

          <ul className="entity-facts">
            <li>
              <b>Based in</b>
              Hyderabad, Telangana, India
            </li>
            <li>
              <b>Serving</b>
              <a href="/locations/hyderabad/">Hyderabad</a>,{' '}
              <a href="/locations/mumbai/">Mumbai</a>, across India &amp;
              worldwide
            </li>
            <li>
              <b>What we build</b>
              Websites, apps, extensions, custom software, social media, SEO
            </li>
            <li>
              <b>Reply time</b>
              Within 24 hours, {contact?.cities ?? 'Hyderabad · Mumbai · India & worldwide'}
            </li>
          </ul>

          <a href="/about/" className="textlink entity-link">
            More about ZS Tech <span className="arr" aria-hidden="true">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
