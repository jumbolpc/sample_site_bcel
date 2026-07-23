import { Moon, Sun } from 'lucide-react';
import { useT } from '../../i18n/useT';
import { useTheme } from '../../context/useTheme';
import styles from './Header.module.css';

function ThemeToggle() {
  const { t } = useT();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      type="button"
      className={styles.chromeButton}
      aria-label={t('header.themeToggleLabel')}
      aria-pressed={isDark}
      onClick={toggleTheme}
    >
      <Icon className={styles.chromeIcon} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}

export default ThemeToggle;
