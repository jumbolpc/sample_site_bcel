import { Link } from 'react-router-dom';
import { useT } from '../i18n/useT';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import PageHero from '../components/layout/PageHero';
import Section from '../components/layout/Section';
import Button from '../components/ui/Button';
import styles from './NotFound.module.css';

const NAV_LINKS = [
  { to: '/', key: 'nav.home' },
  { to: '/about', key: 'nav.about' },
  { to: '/services', key: 'nav.services' },
  { to: '/investment', key: 'nav.investment' },
  { to: '/contact', key: 'nav.contact' },
];

function NotFound() {
  const { t } = useT();
  useDocumentMeta({ title: t('pages.notFound.title'), description: t('pages.notFound.message') });

  return (
    <main id="main-content">
      <PageHero size="lg" title="404" subtitle={t('pages.notFound.message')}>
        <Button as={Link} to="/" variant="accent" size="lg">
          {t('pages.notFound.backHome')}
        </Button>
      </PageHero>

      <Section tone="page">
        <nav aria-label={t('header.mainNavLabel')} className={styles.links}>
          {NAV_LINKS.map((item) => (
            <Link key={item.to} to={item.to} className={styles.link}>
              {t(item.key)}
            </Link>
          ))}
        </nav>
      </Section>
    </main>
  );
}

export default NotFound;
