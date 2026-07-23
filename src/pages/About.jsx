import { Award } from 'lucide-react';
import { useT } from '../i18n/useT';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import PageHero from '../components/layout/PageHero';
import Section from '../components/layout/Section';
import Card from '../components/ui/Card';
import company from '../data/company.json';
import styles from './About.module.css';

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function About() {
  const { t, lang } = useT();
  useDocumentMeta({ title: t('about.hero.title'), description: t('about.hero.subtitle') });

  return (
    <main id="main-content">
      <PageHero title={t('about.hero.title')} subtitle={t('about.hero.subtitle')} />

      <Section tone="page">
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{t('about.history.heading')}</h2>
        </div>
        <div className={styles.timeline}>
          {company.history.map((item) => (
            <div key={item.year} className={styles.timelineItem}>
              <span className={styles.timelineDot} />
              <div className={styles.timelineYear}>{item.year}</div>
              <p className={styles.timelineEvent}>{item.event[lang]}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="sunken">
        <div className={styles.valueGrid}>
          <Card>
            <h3 className={styles.valueTitle}>{t('about.vision.heading')}</h3>
            <p className={styles.valueDesc}>{company.vision[lang]}</p>
          </Card>
          <Card>
            <h3 className={styles.valueTitle}>{t('about.mission.heading')}</h3>
            <p className={styles.valueDesc}>{company.mission[lang]}</p>
          </Card>
          <Card>
            <h3 className={styles.valueTitle}>{t('about.values.heading')}</h3>
            <ul className={styles.valuesList}>
              {company.values.map((value) => (
                <li key={value.title[lang]}>
                  <span className={styles.valueItemTitle}>{value.title[lang]}</span>
                  <span className={styles.valueDesc}> — {value.desc[lang]}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section tone="page">
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{t('about.executives.heading')}</h2>
        </div>
        <div className={styles.execGrid}>
          {company.executives.map((exec) => (
            <div key={exec.name} className={styles.execCard}>
              <div className={styles.avatar} aria-hidden="true">
                {getInitials(exec.name)}
              </div>
              <div>
                <p className={styles.execName}>{exec.name}</p>
                <p className={styles.execTitle}>{exec.title[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="sunken">
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{t('about.awards.heading')}</h2>
        </div>
        <div className={styles.awardGrid}>
          {company.awards.map((award) => (
            <Card key={award.title[lang]} className={styles.awardCard} padding="var(--space-4)">
              <Award className={styles.awardIcon} strokeWidth={2} aria-hidden="true" />
              <div>
                <p className={styles.awardTitle}>{award.title[lang]}</p>
                <p className={styles.execTitle}>{award.year}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="page">
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{t('about.csr.heading')}</h2>
        </div>
        <p className={styles.csrText}>{company.csr[lang]}</p>
      </Section>
    </main>
  );
}

export default About;
