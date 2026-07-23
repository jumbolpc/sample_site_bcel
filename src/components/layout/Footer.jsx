import { Link } from 'react-router-dom';
import { Globe, Mail, Phone } from 'lucide-react';
import { useT } from '../../i18n/useT';
import logo from '../../assets/logo.png';
import Container from './Container';
import styles from './Footer.module.css';

function Footer() {
  const { t } = useT();

  const columns = [
    {
      heading: t('footer.columns.about.heading'),
      links: [
        { label: t('footer.columns.about.aboutUs'), to: '/about' },
        { label: t('footer.columns.about.investment'), to: '/investment' },
        { label: t('footer.columns.about.careers'), to: '/contact' },
      ],
    },
    {
      heading: t('footer.columns.services.heading'),
      links: [
        { label: t('footer.columns.services.personal'), to: '/services' },
        { label: t('footer.columns.services.business'), to: '/services' },
        { label: t('footer.columns.services.digital'), to: '/services' },
      ],
    },
    {
      heading: t('footer.columns.contact.heading'),
      links: [
        { label: t('footer.columns.contact.contactUs'), to: '/contact' },
        { label: t('footer.columns.contact.branchFinder'), to: '/contact' },
        { label: t('footer.columns.contact.callCenter'), to: '/contact' },
      ],
    },
  ];

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <img src={logo} alt="BCEL" className={styles.logo} />
            <p className={styles.tagline}>{t('footer.tagline')}</p>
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

          {columns.map((col) => (
            <div key={col.heading}>
              <h2 className={styles.heading}>{col.heading}</h2>
              <ul className={styles.list}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className={styles.disclaimer}>{t('footer.disclaimer')}</p>

        <div className={styles.bottom}>
          <span>
            © {new Date().getFullYear()} {t('footer.copyright')}
          </span>
          <span>{t('footer.designedBy')}</span>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
