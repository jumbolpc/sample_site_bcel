import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import styles from './Breadcrumb.module.css';

function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="breadcrumb" className={styles.breadcrumb}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={item.to || item.label} className={styles.crumb}>
            {index > 0 && <ChevronRight className={styles.separator} strokeWidth={2} aria-hidden="true" />}
            {isLast || !item.to ? (
              <span className={styles.current} aria-current={isLast ? 'page' : undefined}>
                {item.label}
              </span>
            ) : (
              <Link to={item.to} className={styles.link}>
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

export default Breadcrumb;
