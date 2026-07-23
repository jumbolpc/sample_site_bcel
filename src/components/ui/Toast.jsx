import { CircleCheck, CircleAlert, Info, X } from 'lucide-react';
import styles from './Toast.module.css';

const ICONS = { success: CircleCheck, error: CircleAlert, info: Info };

function Toast({ tone = 'info', message, onClose }) {
  const Icon = ICONS[tone] || ICONS.info;

  return (
    <div role="status" aria-live="polite" className={styles.toast}>
      <Icon className={styles.icon} strokeWidth={2} aria-hidden="true" />
      <span className={styles.message}>{message}</span>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="ປິດ" className={styles.close}>
          <X width="100%" height="100%" strokeWidth={2} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default Toast;
