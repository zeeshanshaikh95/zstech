import { useEffect, useRef, useState } from 'react';

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* One scroll listener for every pending reveal on the page. */
const pending = new Set();
let listening = false;
let frame = 0;
let fallback = 0;

const checkAll = () => {
  frame = 0;
  const viewport = window.innerHeight || document.documentElement.clientHeight;
  pending.forEach((check) => check(viewport));
};

const onScroll = () => {
  if (!frame) frame = requestAnimationFrame(checkAll);
};

const subscribe = (check) => {
  pending.add(check);
  if (!listening) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    listening = true;
  }

  // Never leave content hidden forever if scrolling is unavailable.
  if (!fallback) {
    fallback = window.setTimeout(() => {
      fallback = 0;
      pending.forEach((item) => item(Infinity));
    }, 20000);
  }

  return () => {
    pending.delete(check);
    if (!pending.size && listening) {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      listening = false;
      if (frame) cancelAnimationFrame(frame);
      if (fallback) {
        window.clearTimeout(fallback);
        fallback = 0;
      }
    }
  };
};

export default function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'up',
  as: Tag = 'div',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion()) {
      setVisible(true);
      return undefined;
    }

    const el = ref.current;
    if (!el) return undefined;

    let unsubscribe = () => {};

    const check = (viewport) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewport - 36 && rect.bottom > 0) {
        setVisible(true);
        unsubscribe();
      }
    };

    unsubscribe = subscribe(check);
    check(window.innerHeight || document.documentElement.clientHeight);

    return () => unsubscribe();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
