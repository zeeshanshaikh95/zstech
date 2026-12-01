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
        </Reveal>

        <Reveal delay={80} className="entity-copy">
          <p>
            ZS Tech is led by Shaikh Zeeshan, a developer who would rather
            understand your business than sell you a template. We are based in
            Hyderabad and work with businesses in Mumbai, across India and
            internationally.
          </p>
          <p>
            You will not be passed to an account manager or a hidden team. The
            person who scopes your project is the person who builds it — from the
            first wireframe to launch, training and ongoing support.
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
