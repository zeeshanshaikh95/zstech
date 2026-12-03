export function LandingIntro({ stats }) {
  return (
    <section className="lp-section lp-intro" id="story">
      <div className="lp-section-label lp-reveal">
        <span>01 / The weight</span>
        <span>Strategy · Design · Build · Support</span>
      </div>
      <h2 className="lp-display lp-reveal">
        You built a business.<br />
        Not a <em className="lp-serif">second job.</em>
      </h2>
      <div className="lp-intro-grid">
        <p className="lp-intro-copy lp-reveal">
          Most owners do not need another dashboard or another agency that disappears.
          They need one team that can hold the website, the systems, the content and the
          follow-through — without adding more to their plate.
        </p>
        <p className="lp-intro-copy lp-intro-copy-muted lp-reveal">
          ZS Tech builds the digital side of your business from scratch. Clear scope,
          clean code, calm communication and a plan for what happens after launch.
          One team, start to finish.
        </p>
      </div>
      <div className="lp-stats">
        {stats.map((stat) => (
          <div className="lp-stat lp-reveal" key={stat.label}>
            <strong>{stat.value}{stat.suffix}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function LandingServices({ services }) {
  return (
    <section className="lp-section lp-services" id="services">
      <div className="lp-section-label lp-reveal">
        <span>02 / What we build</span>
        <span>Six ways we carry the weight</span>
      </div>
      <div className="lp-services-head">
        <h2 className="lp-display lp-reveal">
          The whole<br /><em className="lp-serif">digital side.</em>
        </h2>
        <p className="lp-section-note lp-reveal">
          Websites, apps, extensions, systems, social and search — designed and built
          around how your business actually works.
        </p>
      </div>
      <div className="lp-service-list">
        {services.map((service) => (
          <a className="lp-service-row lp-reveal" href="/services/" key={service.id}>
            <span className="lp-service-num">{service.num}</span>
            <span className="lp-service-title">{service.title}</span>
            <span className="lp-service-desc">{service.description}</span>
            <span className="lp-service-tags">
              {service.tags.map((tag) => <i key={tag}>{tag}</i>)}
            </span>
            <span className="lp-service-arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function LandingWork({ projects }) {
  const featured = projects.filter((project) => project.image).slice(0, 2);
  const more = projects.filter((project) => !project.image).slice(0, 3);

  return (
    <section className="lp-section lp-work" id="work">
      <div className="lp-section-label lp-reveal">
        <span>03 / Selected work</span>
        <span>Built for real businesses</span>
      </div>
      <div className="lp-work-head">
        <h2 className="lp-display lp-reveal">
          Quietly<br /><em className="lp-serif">obsessive.</em>
        </h2>
        <p className="lp-section-note lp-reveal">
          A few of the businesses we have helped look sharper, sell easier and run calmer.
        </p>
      </div>
      <div className="lp-work-grid">
        {featured.map((project, index) => (
          <a
            className={`lp-project lp-project-${index + 1} lp-reveal`}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            key={project.id}
          >
            <span className="lp-project-media">
              <img src={project.image} alt={`${project.name} website`} loading="lazy" />
            </span>
            <span className="lp-project-meta">
              <span>
                <strong>{project.name}</strong>
                <small>{project.tag} · {project.year}</small>
              </span>
              <span className="lp-project-domain">{project.domain} <b aria-hidden="true">↗</b></span>
            </span>
            <span className="lp-project-summary">{project.summary}</span>
          </a>
        ))}
      </div>
      {more.length ? (
        <div className="lp-work-more">
          {more.map((project) => (
            <a className="lp-work-mini lp-reveal" href="/work/" key={project.id}>
              <span>{project.name}</span>
              <small>{project.tag}</small>
              <b aria-hidden="true">↗</b>
            </a>
          ))}
        </div>
      ) : null}
    </section>
  );
}

export function LandingProcess({ steps }) {
  return (
    <section className="lp-section lp-process" id="process">
      <div className="lp-section-label lp-reveal">
        <span>04 / How we work</span>
        <span>No black boxes</span>
      </div>
      <div className="lp-process-head">
        <h2 className="lp-display lp-reveal">
          Calm is<br /><em className="lp-serif">a process.</em>
        </h2>
        <p className="lp-section-note lp-reveal">
          You always know what is happening, what comes next and who is doing it.
          Fixed scope, clear milestones, no surprise invoices.
        </p>
      </div>
      <div className="lp-process-list">
        {steps.map((step) => (
          <div className="lp-process-row lp-reveal" key={step.num}>
            <span className="lp-process-num">{step.num}</span>
            <span className="lp-process-kick">{step.kick}</span>
            <h3>{step.title}</h3>
            <p>{step.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function LandingVoices({ testimonials, faq }) {
  return (
    <section className="lp-section lp-voices" id="voices">
      <div className="lp-section-label lp-reveal">
        <span>05 / In their words</span>
        <span>Owners, not case studies</span>
      </div>
      <h2 className="lp-display lp-reveal">
        The best part?<br /><em className="lp-serif">They stopped worrying.</em>
      </h2>
      <div className="lp-voice-grid">
        {testimonials.slice(0, 3).map((item) => (
          <figure className="lp-voice lp-reveal" key={item.name}>
            <blockquote>“{item.text}”</blockquote>
            <figcaption>
              <span className="lp-avatar" style={{ background: item.gradient }}>{item.initials}</span>
              <span><strong>{item.name}</strong><small>{item.role}</small></span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="lp-faq">
        <div className="lp-faq-head lp-reveal">
          <span className="lp-eyebrow">Questions, answered</span>
          <h3>Before you ask.</h3>
        </div>
        <div className="lp-faq-list">
          {faq.slice(0, 4).map((item) => (
            <details className="lp-faq-item lp-reveal" key={item.q}>
              <summary>{item.q}<span aria-hidden="true">+</span></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LandingContact({ contact }) {
  return (
    <section className="lp-contact" id="contact">
      <div className="lp-contact-glow" aria-hidden="true" />
      <span className="lp-eyebrow lp-reveal">Have a project in mind?</span>
      <h2 className="lp-display lp-reveal">
        Let&apos;s build<br /><em className="lp-serif">the digital side.</em>
      </h2>
      <p className="lp-contact-note lp-reveal">
        Tell us what you are trying to fix, launch or grow. We will reply within 24 hours
        with a clear next step — not a sales script.
      </p>
      <div className="lp-contact-actions lp-reveal">
        <a className="lp-btn lp-btn-dark" href="/contact/">Start a project <span aria-hidden="true">↗</span></a>
        <a className="lp-btn lp-btn-line" href={contact?.whatsapp ?? 'https://wa.me/919869706422'} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
      </div>
      <div className="lp-contact-foot lp-reveal">
        <a href={`mailto:${contact?.email ?? 'zstech103@gmail.com'}`}>{contact?.email ?? 'zstech103@gmail.com'}</a>
        <span>{contact?.cities ?? 'Hyderabad · Mumbai · India & worldwide'}</span>
      </div>
    </section>
  );
}
