import { useRef } from 'react';
import styles from './Tabs.module.css';

function Tabs({ tabs = [], active, onChange }) {
  const refs = useRef([]);

  function handleKeyDown(e, index) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = e.key === 'ArrowRight' ? (index + 1) % tabs.length : (index - 1 + tabs.length) % tabs.length;
    if (onChange) onChange(tabs[next]);
    refs.current[next]?.focus();
  }

  return (
    <div role="tablist" className={styles.tablist}>
      {tabs.map((tab, index) => (
        <button
          key={tab}
          ref={(el) => (refs.current[index] = el)}
          type="button"
          role="tab"
          aria-selected={tab === active}
          tabIndex={tab === active ? 0 : -1}
          onClick={() => onChange && onChange(tab)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          className={styles.tab}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export default Tabs;
