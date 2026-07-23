import { X } from 'lucide-react';
import styles from './Tag.module.css';

function Tag({ children, onRemove }) {
  return (
    <span className={styles.tag}>
      {children}
      {onRemove && (
        <button type="button" onClick={onRemove} aria-label="ລຶບອອກ" className={styles.remove}>
          <X aria-hidden="true" width="100%" height="100%" strokeWidth={2} />
        </button>
      )}
    </span>
  );
}

export default Tag;
