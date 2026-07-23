import { useId } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './Select.module.css';

function Select({ label, options = [], value, onChange, required = false }) {
  const id = useId();

  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
          {required && ' *'}
        </label>
      )}
      <div className={styles.wrap}>
        <select id={id} value={value} onChange={onChange} required={required} className={styles.select}>
          {options.map((option) => {
            const optValue = typeof option === 'object' ? option.value : option;
            const optLabel = typeof option === 'object' ? option.label : option;
            return (
              <option key={optValue} value={optValue}>
                {optLabel}
              </option>
            );
          })}
        </select>
        <ChevronDown className={styles.chevron} strokeWidth={2} aria-hidden="true" />
      </div>
    </div>
  );
}

export default Select;
