import { MapPin, Phone, Mail, Clock, Headphones, Globe } from 'lucide-react';
import { useT } from '../i18n/useT';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import PageHero from '../components/layout/PageHero';
import Section from '../components/layout/Section';
import Card from '../components/ui/Card';
import Accordion from '../components/ui/Accordion';
import ContactForm from '../components/features/ContactForm';
import BranchFinder from '../components/features/BranchFinder';
import faq from '../data/faq.json';
import styles from './Contact.module.css';

function Contact() {
  const { t, lang } = useT();
  useDocumentMeta({ title: t('contact.hero.title'), description: t('contact.hero.subtitle') });

  const faqItems = faq.map((item) => ({ id: item.id, question: item.q[lang], answer: item.a[lang] }));

  return (
    <main id="main-content">
      <PageHero title={t('contact.hero.title')} subtitle={t('contact.hero.subtitle')} />

      <Section tone="page">
        <div className={styles.grid}>
          <div>
            <h2 className={styles.formHeading}>{t('contact.form.heading')}</h2>
            <ContactForm />
          </div>

          <Card className={styles.infoCard}>
            <h2 className={styles.infoHeading}>{t('contact.info.heading')}</h2>

            <div className={styles.infoItem}>
              <MapPin className={styles.infoIcon} strokeWidth={2} aria-hidden="true" />
              <div>
                <p className={styles.infoLabel}>{t('contact.info.addressLabel')}</p>
                <p className={styles.infoValue}>{t('contact.info.address')}</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <Phone className={styles.infoIcon} strokeWidth={2} aria-hidden="true" />
              <div>
                <p className={styles.infoLabel}>{t('contact.info.phoneLabel')}</p>
                <p className={styles.infoValue}>{t('contact.info.phone')}</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <Mail className={styles.infoIcon} strokeWidth={2} aria-hidden="true" />
              <div>
                <p className={styles.infoLabel}>{t('contact.info.emailLabel')}</p>
                <p className={styles.infoValue}>{t('contact.info.email')}</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <Clock className={styles.infoIcon} strokeWidth={2} aria-hidden="true" />
              <div>
                <p className={styles.infoLabel}>{t('contact.info.hoursLabel')}</p>
                <p className={styles.infoValue}>{t('contact.info.hours')}</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <Headphones className={styles.infoIcon} strokeWidth={2} aria-hidden="true" />
              <div>
                <p className={styles.infoLabel}>{t('contact.info.callCenterLabel')}</p>
                <p className={styles.infoValue}>{t('contact.info.callCenter')}</p>
              </div>
            </div>

            <div>
              <p className={styles.infoLabel}>{t('contact.info.socialLabel')}</p>
              <div className={styles.social}>
                <a href="#" aria-label={t('footer.socialWebsite')}>
                  <Globe className={styles.socialIcon} strokeWidth={2} aria-hidden="true" />
                </a>
                <a href="#" aria-label={t('footer.socialEmail')}>
                  <Mail className={styles.socialIcon} strokeWidth={2} aria-hidden="true" />
                </a>
                <a href="#" aria-label={t('footer.socialPhone')}>
                  <Phone className={styles.socialIcon} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      <Section tone="sunken">
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{t('contact.faq.heading')}</h2>
        </div>
        <Accordion items={faqItems} />
      </Section>

      <Section tone="page">
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>{t('contact.branchFinder.heading')}</h2>
        </div>
        <BranchFinder showTypeFilter showCount />
      </Section>
    </main>
  );
}

export default Contact;
