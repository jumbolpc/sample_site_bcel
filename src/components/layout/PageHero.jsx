import { cx } from '../../utils/cx';
import Container from './Container';
import styles from './PageHero.module.css';

function PageHero({ title, subtitle, size = 'md', children }) {
  return (
    <div className={cx(styles.hero, size === 'lg' && styles.lg)}>
      <Container>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {children && <div className={styles.actions}>{children}</div>}
      </Container>
    </div>
  );
}

export default PageHero;
