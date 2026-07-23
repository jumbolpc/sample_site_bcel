import { cx } from '../../utils/cx';
import styles from './Badge.module.css';

function Badge({ tone = 'neutral', children }) {
  return <span className={cx(styles.badge, styles[tone])}>{children}</span>;
}

export default Badge;
