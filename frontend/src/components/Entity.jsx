import Reveal from './Reveal.jsx';

export default function Entity({ contact }) {
  return (
    <section id="about" className="section entity" aria-labelledby="entity-title">
      <div className="wrap entity-grid">
        <Reveal>
          <span className="kicker">The people behind the story</span>
          <h2 className="sec-title" id="entity-title">
            A small studio with a{' '}
            <span className="serif">long attention span.</span>
          </h2>
          <div className="entity-gallery" aria-hidden="true">
            <img src="/images/social-bm-shelf.jpg" alt="" loading="lazy" decoding="async" />
            <img src="/images/social-glow.jpg" alt="" loading="lazy" decoding="async" />
            <img src="/images/social-face.jpg" alt="" loading="lazy" decoding="async" />
            <img src="/images/social-hair.jpg" alt="" loading="lazy" decoding="async" />
          </div>
        </Reveal>

        <Reveal delay={80} className="entity-copy">
          <p>
            ZS Tech is led by Shaikh Zeeshan, a developer who would rather
            understand your business than sell you a template. Based in
            Hyderabad, working with businesses in Mumbai, across India and
            internationally.
          </p>
          <p>
            ZS Tech (zstech.space) is an independent studio. It is not
            affiliated with ZSTECH LTD (zstech.uk), ZS Tech Industrial
            Solutions (zstech.com.pk), or other companies using a similar name.
          </p>
          <p>
            No account managers. No hidden team. The person who scopes your
            project is the person who builds it.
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
