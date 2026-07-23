import styles from './Container.module.css';

function Container({ children, as: Tag = 'div' }) {
  return <Tag className={styles.container}>{children}</Tag>;
}

export default Container;
