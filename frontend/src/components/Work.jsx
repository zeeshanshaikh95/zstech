import { memo, useCallback, useState } from 'react';
import Reveal from './Reveal.jsx';
import ProjectArt, { projectTheme } from './ProjectArt.jsx';
import ProjectModal from './ProjectModal.jsx';

const WorkCard = memo(function WorkCard({ project, onOpen, delay }) {
  const theme = projectTheme(project.id);

  return (
    <Reveal delay={delay}>
      <article className="card work-card">
        <div
          className="work-media"
          style={{ background: `radial-gradient(120% 100% at 50% 0%, ${theme.glow}, transparent 72%)` }}
        >
          <ProjectArt project={project} />
        </div>
        <div className="work-body">
          <div className="work-meta">
            <span className="cat">{project.tag}</span>
            <span className="wm-right">
              {project.url ? <span className="live"><i />Live</span> : null}
              <span>{project.year}</span>
            </span>
          </div>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <span className="textlink">
            View case study <span className="arr" aria-hidden="true">→</span>
          </span>
        </div>
        <button
          type="button"
          className="work-open"
          aria-label={`View ${project.name} case study`}
          onClick={() => onOpen(project)}
        />
      </article>
    </Reveal>
  );
});

export default function Work({ projects, contact, standalone = false }) {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section id="work" className="section section--soft">
      <div className="wrap">
        {!standalone ? (
          <Reveal className="sec-head sec-head--split">
            <div>
              <span className="kicker">Chapter 03 · The proof</span>
              <h2 className="sec-title">
                Real businesses.<br />
                <span className="serif">Real before-and-after.</span>
              </h2>
            </div>
            <p className="sec-sub">
              A salon in Mira Road. A dietitian in Hyderabad. A beauty brand that
              went from 4k to 50k monthly views. Open any card for the full story.
            </p>
          </Reveal>
        ) : null}

        <div className="work-grid">
          {projects.map((project, i) => (
            <WorkCard
              key={project.id}
              project={project}
              onOpen={setActive}
              delay={i * 70}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={close} contact={contact} />
    </section>
  );
}
