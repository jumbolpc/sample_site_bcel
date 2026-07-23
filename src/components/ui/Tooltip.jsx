import { useId, useState } from 'react';
import styles from './Tooltip.module.css';

function Tooltip({ label, children }) {
  const [show, setShow] = useState(false);
  const id = useId();

  return (
    <span
      className={styles.wrap}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
      aria-describedby={show ? id : undefined}
    >
      {children}
      {show && (
        <span role="tooltip" id={id} className={styles.bubble}>
          {label}
        </span>
      )}
    </span>
  );
}

export default Tooltip;
