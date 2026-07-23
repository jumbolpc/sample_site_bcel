import { cx } from '../../utils/cx';
import styles from './IconButton.module.css';

function IconButton({ icon: Icon, label, variant = 'ghost', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cx(styles.iconButton, styles[variant])}
    >
      <Icon className={styles.icon} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}

export default IconButton;
