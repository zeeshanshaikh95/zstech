import Reveal from './Reveal.jsx';

const ICONS = {
  chat: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  tag: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <circle cx="7" cy="7" r="1" />
    </svg>
  ),
  image: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </svg>
  ),
  moon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  ),
};

const SCENES = [
  {
    time: '07:12',
    icon: 'chat',
    title: 'A DM arrives.',
    text: 'You see it at lunch. They already booked someone else.',
  },
  {
    time: '11:30',
    icon: 'tag',
    title: 'A price question.',
    text: 'A voice note. The same question tomorrow.',
  },
  {
    time: '16:45',
    icon: 'image',
    title: 'Your best work?',
    text: 'On your phone. Your website still says 2023.',
  },
  {
    time: '23:10',
    icon: 'moon',
    title: 'Shop closed.',
    text: 'You are still updating a spreadsheet.',
  },
];

export default function StoryProblem() {
  return (
    <section id="story" className="story-problem" aria-labelledby="story-problem-title">
      <div className="wrap story-split">
        <Reveal className="story-aside" variant="left">
          <span className="kicker">The part nobody warns you about</span>
          <h2 className="sec-title" id="story-problem-title">
            The work is good.<br />
            <span className="serif">The wiring is the problem.</span>
          </h2>
          <p className="story-lead">
            You did not start a business to chase DMs, rebuild spreadsheets or
            explain your price five times a day.
          </p>
          <p className="story-truth">
            Nothing here is a talent problem.{' '}
            <span className="serif">It is a wiring problem.</span>
          </p>
        </Reveal>

        <div className="story-right">
          <div className="scene-list">
            {SCENES.map((scene, index) => (
              <Reveal key={scene.time} delay={index * 90} variant="right">
                <article className="scene">
                  <span className="scene-time">{scene.time}</span>
                  <span className="scene-icon" aria-hidden="true">
                    {ICONS[scene.icon]}
                  </span>
                  <div className="scene-copy">
                    <h3>{scene.title}</h3>
                    <p>{scene.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} variant="up">
            <figure className="story-photo">
              <img
                src="/images/story-night.jpg"
                alt="A salon storefront at night, still open behind the scenes"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>23:10</span>
                The site looks fine. The owner is still awake.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
