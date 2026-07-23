import { cx } from '../../utils/cx';
import styles from './Card.module.css';

function Card({ children, padding = 'var(--space-6)', as: Tag = 'div', className, ...rest }) {
  return (
    <Tag className={cx(styles.card, className)} style={{ padding }} {...rest}>
      {children}
    </Tag>
  );
}

export default Card;
