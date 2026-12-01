import { useEffect, useState } from 'react';

const CHAPTERS = [
  { id: 'story', num: '01', label: 'The problem' },
  { id: 'shift', num: '02', label: 'The shift' },
  { id: 'services', num: '03', label: 'Front door' },
  { id: 'systems', num: '04', label: 'Back office' },
  { id: 'work', num: '05', label: 'Proof' },
  { id: 'social', num: '06', label: 'Momentum' },
  { id: 'process', num: '07', label: 'Path' },
  { id: 'contact', num: '08', label: 'Next chapter' },
];

export default function StoryRail() {
  const [active, setActive] = useState('story');

  useEffect(() => {
    const chapters = CHAPTERS
      .map((chapter) => ({ ...chapter, el: document.getElementById(chapter.id) }))
      .filter((chapter) => chapter.el);

    if (!chapters.length) return undefined;

    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.42;
      let current = chapters[0].id;

      chapters.forEach((chapter) => {
        const rect = chapter.el.getBoundingClientRect();
        if (rect.top <= marker) current = chapter.id;
      });

      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav className="story-rail" aria-label="Story chapters">
      {CHAPTERS.map((chapter) => (
        <a
          key={chapter.id}
          href={`#${chapter.id}`}
          className={active === chapter.id ? 'active' : ''}
          aria-label={`Chapter ${chapter.num}: ${chapter.label}`}
          aria-current={active === chapter.id ? 'true' : undefined}
        >
          <span className="sr-label">{chapter.label}</span>
          <span className="sr-num" aria-hidden="true">{chapter.num}</span>
          <span className="sr-dot" aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
