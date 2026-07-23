import { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { useT } from '../i18n/useT';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import PageHero from '../components/layout/PageHero';
import Section from '../components/layout/Section';
import Tabs from '../components/ui/Tabs';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Dialog from '../components/ui/Dialog';
import Table from '../components/ui/Table';
import LoanCalculator from '../components/features/LoanCalculator';
import servicesData from '../data/services.json';
import fees from '../data/fees.json';
import { getIcon } from '../utils/iconMap';
import styles from './Services.module.css';

const CATEGORIES = ['personal', 'business', 'digital', 'international'];

function Services() {
  const { t, lang } = useT();
  useDocumentMeta({ title: t('services.hero.title'), description: t('services.hero.subtitle') });
  const categoryLabels = {
    personal: t('services.categories.personal'),
    business: t('services.categories.business'),
    digital: t('services.categories.digital'),
    international: t('services.categories.international'),
  };
  const [activeCategory, setActiveCategory] = useState('personal');
  const [openServiceId, setOpenServiceId] = useState(null);

  const activeTabLabel = categoryLabels[activeCategory];
  const visibleServices = useMemo(() => servicesData.filter((s) => s.category === activeCategory), [activeCategory]);
  const openService = servicesData.find((s) => s.id === openServiceId) || null;

  const feeColumns = [
    { key: 'name', label: t('services.fees.nameCol'), render: (row) => row.name[lang] },
    { key: 'amount', label: t('services.fees.amountCol'), render: (row) => row.amount[lang] },
  ];

  return (
    <main id="main-content">
      <PageHero title={t('services.hero.title')} subtitle={t('services.hero.subtitle')} />

      <Section tone="page">
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{t('services.allServicesHeading')}</h2>
        </div>
        <div className={styles.tabsWrap}>
          <Tabs
            tabs={CATEGORIES.map((c) => categoryLabels[c])}
            active={activeTabLabel}
            onChange={(label) => setActiveCategory(CATEGORIES.find((c) => categoryLabels[c] === label))}
          />
        </div>

        <div className={styles.grid}>
          {visibleServices.map((service) => {
            const Icon = getIcon(service.icon);
            return (
              <Card key={service.id} className={styles.card}>
                <Icon className={styles.icon} strokeWidth={2} aria-hidden="true" />
                <h3 className={styles.name}>{service.name[lang]}</h3>
                <p className={styles.desc}>{service.desc[lang]}</p>
                <Button variant="secondary" size="sm" className={styles.detailsButton} onClick={() => setOpenServiceId(service.id)}>
                  {t('services.detailsButton')}
                </Button>
              </Card>
            );
          })}
        </div>

        {activeCategory === 'personal' && (
          <div className={styles.calculatorSection}>
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>{t('services.loanCalculator.heading')}</h2>
              <p className={styles.sectionSubtitle}>{t('services.loanCalculator.subheading')}</p>
            </div>
            <LoanCalculator />
          </div>
        )}
      </Section>

      <Section tone="sunken">
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{t('services.fees.heading')}</h2>
        </div>
        <Table columns={feeColumns} rows={fees} caption={t('services.fees.disclaimer')} />
      </Section>

      <Dialog open={Boolean(openService)} title={openService?.name[lang] ?? ''} onClose={() => setOpenServiceId(null)}>
        {openService && (
          <>
            <p className={styles.dialogDesc}>{openService.desc[lang]}</p>
            <h4 className={styles.highlightsHeading}>{t('services.highlightsHeading')}</h4>
            <ul className={styles.highlightsList}>
              {openService.highlights.map((highlight) => (
                <li key={highlight[lang]} className={styles.highlightItem}>
                  <Check className={styles.highlightIcon} strokeWidth={2} aria-hidden="true" />
                  {highlight[lang]}
                </li>
              ))}
            </ul>
          </>
        )}
      </Dialog>
    </main>
  );
}

export default Services;
