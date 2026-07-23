import { useId } from 'react';
import styles from './Textarea.module.css';

function Textarea({ label, placeholder, helper, error, value, onChange, required = false, rows = 5 }) {
  const id = useId();
  const helperId = helper || error ? `${id}-helper` : undefined;

  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
          {required && ' *'}
        </label>
      )}
      <textarea
        id={id}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={helperId}
        className={styles.textarea}
      />
      {(helper || error) && (
        <span id={helperId} className={error ? styles.error : styles.helper}>
          {error || helper}
        </span>
      )}
    </div>
  );
}

export default Textarea;
