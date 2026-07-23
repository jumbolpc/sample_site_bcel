import { useId } from 'react';
import { Check } from 'lucide-react';
import styles from './Checkbox.module.css';

function Checkbox({ label, checked, onChange, required = false, error }) {
  const id = useId();
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={styles.wrap}>
      <label className={styles.label}>
        <input
          type="checkbox"
          className={styles.nativeInput}
          checked={checked}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          onChange={(e) => onChange && onChange(e.target.checked)}
        />
        <span className={styles.box}>{checked && <Check className={styles.check} strokeWidth={3} aria-hidden="true" />}</span>
        {label && <span className={styles.text}>{label}</span>}
      </label>
      {error && (
        <span id={errorId} className={styles.error}>
          {error}
        </span>
      )}
    </div>
  );
}

export default Checkbox;
