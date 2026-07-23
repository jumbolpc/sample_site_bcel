import { useEffect, useRef, useState } from 'react';
import styles from './StatCounter.module.css';

const DURATION_MS = 900;

function StatCounter({ value, label, suffix = '', prefix = '' }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const played = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || played.current) return;
        played.current = true;

        if (reduceMotion) {
          setDisplay(value);
          return;
        }

        const start = performance.now();
        function tick(now) {
          const progress = Math.min((now - start) / DURATION_MS, 1);
          setDisplay(Math.round(value * progress));
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className={styles.stat}>
      <span className={styles.value}>
        {prefix}
        {display.toLocaleString('en-US')}
        {suffix}
      </span>
      <span className={styles.label}>{label}</span>
    </div>
  );
}

export default StatCounter;
