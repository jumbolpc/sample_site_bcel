import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cx } from '../../utils/cx';
import { useT } from '../../i18n/useT';
import logo from '../../assets/logo.png';
import Button from '../ui/Button';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import Container from './Container';
import styles from './Header.module.css';

function Header() {
  const { t } = useT();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/about', label: t('nav.about') },
    { to: '/services', label: t('nav.services') },
    { to: '/investment', label: t('nav.investment') },
    { to: '/contact', label: t('nav.contact') },
  ];

  useEffect(() => {
    if (!drawerOpen) return undefined;
    document.body.style.overflow = 'hidden';
    function handleKeyDown(e) {
      if (e.key === 'Escape') setDrawerOpen(false);
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.bar}>
          <NavLink to="/" className={styles.logoLink} aria-label={t('header.homeLinkLabel')}>
            <img src={logo} alt="BCEL" className={styles.logo} />
          </NavLink>

          <nav aria-label={t('header.mainNavLabel')} className={styles.desktopNav}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => cx(styles.navLink, isActive && styles.navLinkActive)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.chrome}>
            <LanguageSwitcher />
            <ThemeToggle />
            <Button variant="accent" size="sm">
              {t('header.cta')}
            </Button>
          </div>

          <button
            type="button"
            className={styles.hamburger}
            aria-label={t('header.openMenu')}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
          >
            <Menu className={styles.hamburgerIcon} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </Container>

      {drawerOpen && (
        <div className={styles.drawer} role="dialog" aria-modal="true" aria-label={t('header.mainNavLabel')}>
          <div className={styles.drawerTop}>
            <img src={logo} alt="BCEL" className={styles.logo} />
            <button type="button" aria-label={t('header.closeMenu')} onClick={() => setDrawerOpen(false)} className={styles.hamburger}>
              <X className={styles.hamburgerIcon} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label={t('header.mobileNavLabel')} className={styles.drawerNav}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setDrawerOpen(false)}
                className={({ isActive }) => cx(styles.drawerLink, isActive && styles.drawerLinkActive)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className={styles.drawerChrome}>
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
