import { useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './Accordion.module.css';

function Accordion({ items = [], allowMultiple = false }) {
  const [openIds, setOpenIds] = useState(() => new Set());
  const baseId = useId();
  const triggerRefs = useRef([]);

  function toggle(id) {
    setOpenIds((prev) => {
      const next = allowMultiple ? new Set(prev) : new Set();
      if (prev.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function handleKeyDown(e, index) {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const next = e.key === 'ArrowDown' ? (index + 1) % items.length : (index - 1 + items.length) % items.length;
    triggerRefs.current[next]?.focus();
  }

  return (
    <div className={styles.accordion}>
      {items.map((item, index) => {
        const isOpen = openIds.has(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id} className={styles.item}>
            <h3>
              <button
                ref={(el) => (triggerRefs.current[index] = el)}
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={styles.trigger}
              >
                {item.question}
                <ChevronDown className={styles.chevron} strokeWidth={2} aria-hidden="true" />
              </button>
            </h3>
            {isOpen && (
              <div id={panelId} role="region" aria-labelledby={triggerId} className={styles.panel}>
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Accordion;
