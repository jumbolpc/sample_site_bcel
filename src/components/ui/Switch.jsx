import styles from './Switch.module.css';

function Switch({ checked, onChange, label }) {
  return (
    <label className={styles.label}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={!label ? 'toggle' : undefined}
        onClick={() => onChange && onChange(!checked)}
        className={styles.track}
      >
        <span className={styles.thumb} />
      </button>
      {label && <span className={styles.text}>{label}</span>}
    </label>
  );
}

export default Switch;
