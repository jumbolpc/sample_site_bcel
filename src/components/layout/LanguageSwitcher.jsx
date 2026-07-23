import { useEffect, useRef, useState } from 'react';
import { Languages } from 'lucide-react';
import { LANGUAGES } from '../../i18n/LanguageContext';
import { useT } from '../../i18n/useT';
import styles from './Header.module.css';

function LanguageSwitcher() {
  const { lang, setLang, t } = useT();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    function handlePointerDown(e) {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') setOpen(false);
    }

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const currentLabel = LANGUAGES.find((item) => item.code === lang)?.label;

  return (
    <div className={styles.chromeWrap} ref={wrapRef}>
      <button
        type="button"
        className={styles.chromeButton}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('header.languageSwitcherLabel')}
        onClick={() => setOpen((prev) => !prev)}
      >
        <Languages className={styles.chromeIcon} strokeWidth={2} aria-hidden="true" />
        {currentLabel}
      </button>
      {open && (
        <ul role="listbox" aria-label={t('header.languageSwitcherLabel')} className={styles.chromeMenu}>
          {LANGUAGES.map((item) => (
            <li key={item.code}>
              <button
                type="button"
                role="option"
                aria-selected={item.code === lang}
                className={styles.chromeMenuItem}
                onClick={() => {
                  setLang(item.code);
                  setOpen(false);
                }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default LanguageSwitcher;
