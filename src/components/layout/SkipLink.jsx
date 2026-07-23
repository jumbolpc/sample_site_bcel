import { useT } from '../../i18n/useT';
import styles from './SkipLink.module.css';

function SkipLink() {
  const { t } = useT();

  return (
    <a href="#main-content" className={styles.link}>
      {t('common.skipToContent')}
    </a>
  );
}

export default SkipLink;
