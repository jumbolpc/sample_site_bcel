import styles from './Radio.module.css';

function Radio({ label, checked, onChange, name }) {
  return (
    <label className={styles.label}>
      <input type="radio" name={name} className={styles.nativeInput} checked={checked} onChange={() => onChange && onChange()} />
      <span className={styles.circle}>{checked && <span className={styles.dot} />}</span>
      {label && <span className={styles.text}>{label}</span>}
    </label>
  );
}

export default Radio;
