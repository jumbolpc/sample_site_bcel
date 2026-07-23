import styles from './PageLoader.module.css';

function PageLoader() {
  return (
    <div className={styles.wrap} role="status" aria-label="Loading">
      <span className={styles.spinner} aria-hidden="true" />
    </div>
  );
}

export default PageLoader;
