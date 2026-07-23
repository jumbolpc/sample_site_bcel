import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useT } from '../i18n/useT';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import PageHero from '../components/layout/PageHero';
import Section from '../components/layout/Section';
import Card from '../components/ui/Card';
import Tag from '../components/ui/Tag';
import StatCounter from '../components/ui/StatCounter';
import Button from '../components/ui/Button';
import RateTable from '../components/features/RateTable';
import BranchFinder from '../components/features/BranchFinder';
import services from '../data/services.json';
import news from '../data/news.json';
import company from '../data/company.json';
import { getIcon } from '../utils/iconMap';
import { formatDate } from '../utils/formatDate';
import styles from './Home.module.css';

const FEATURED_PRODUCTS = [
  { id: 1, to: '/services' },
  { id: 2, to: '/services' },
  { id: 3, to: '/investment' },
  { id: 4, to: '/services' },
  { id: 7, to: '/services' },
  { id: 10, to: '/services' },
];

function Home() {
  const { t, lang } = useT();
  useDocumentMeta({ title: t('pages.home.title'), description: t('home.hero.subtitle') });
  const latestNews = news.slice(0, 3);

  return (
    <main id="main-content">
      <PageHero size="lg" title={t('home.hero.title')} subtitle={t('home.hero.subtitle')}>
        <div className={styles.heroActions}>
          <Link to="/services" className={styles.heroCtaPrimary}>
            {t('home.hero.ctaPrimary')}
          </Link>
          <Link to="/services" className={styles.heroCtaGhost}>
            {t('home.hero.ctaSecondary')}
          </Link>
        </div>
      </PageHero>

      <Section tone="page" ariaLabel={t('home.products.heading')}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{t('home.products.heading')}</h2>
          <p className={styles.sectionSubtitle}>{t('home.products.subheading')}</p>
        </div>
        <div className={styles.productGrid}>
          {FEATURED_PRODUCTS.map(({ id, to }) => {
            const service = services.find((item) => item.id === id);
            if (!service) return null;
            const Icon = getIcon(service.icon);
            return (
              <Card key={id} as={Link} to={to} className={styles.productCard}>
                <Icon className={styles.productIcon} strokeWidth={2} aria-hidden="true" />
                <h3 className={styles.productName}>{service.name[lang]}</h3>
                <p className={styles.productDesc}>{service.desc[lang]}</p>
                <span className={styles.productLink}>
                  {t('home.products.viewMore')} <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section tone="sunken" ariaLabel={t('home.rates.heading')}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{t('home.rates.heading')}</h2>
        </div>
        <RateTable />
      </Section>

      <Section tone="page" ariaLabel={t('home.stats.heading')}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{t('home.stats.heading')}</h2>
        </div>
        <div className={styles.statsGrid}>
          <StatCounter value={company.stats.yearsExperience} suffix="+" label={t('home.stats.yearsExperience')} />
          <StatCounter value={company.stats.branches} label={t('home.stats.branches')} />
          <StatCounter value={company.stats.atms} label={t('home.stats.atms')} />
          <StatCounter value={company.stats.bcelOneUsers} suffix="+" label={t('home.stats.bcelOneUsers')} />
        </div>
      </Section>

      <Section tone="sunken" ariaLabel={t('home.news.heading')}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{t('home.news.heading')}</h2>
        </div>
        <div className={styles.newsGrid}>
          {latestNews.map((item) => (
            <Card key={item.id} className={styles.newsCard}>
              <div className={styles.newsMeta}>
                <Tag>{item.tag[lang]}</Tag>
                <span className={styles.newsDate}>{formatDate(item.date, lang)}</span>
              </div>
              <h3 className={styles.newsTitle}>{item.title[lang]}</h3>
              <p className={styles.newsExcerpt}>{item.excerpt[lang]}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="page" ariaLabel={t('home.branchFinder.heading')}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{t('home.branchFinder.heading')}</h2>
        </div>
        <BranchFinder limit={5} showViewAllLink />
      </Section>

      <Section tone="inverse" ariaLabel={t('home.closingCta.heading')}>
        <div className={styles.closingCta}>
          <h2 className={styles.closingTitle}>{t('home.closingCta.heading')}</h2>
          <p className={styles.closingSubtitle}>{t('home.closingCta.subtitle')}</p>
          <Button as={Link} to="/contact" variant="primary" size="lg">
            {t('home.closingCta.button')}
          </Button>
        </div>
      </Section>
    </main>
  );
}

export default Home;
