import { useId } from 'react';
import styles from './Input.module.css';

function Input({ label, placeholder, type = 'text', helper, error, value, onChange, required = false }) {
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
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={helperId}
        className={styles.input}
      />
      {(helper || error) && (
        <span id={helperId} className={error ? styles.error : styles.helper}>
          {error || helper}
        </span>
      )}
    </div>
  );
}

export default Input;
