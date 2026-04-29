import { Gauge } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const navKeys = ['benefits', 'pricing', 'testimonials', 'contact'] as const;
const socialKeys = ['instagram', 'facebook', 'tiktok'] as const;

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <a className="brand" href="#hero" aria-label={t('brand.name')}>
            <Gauge aria-hidden="true" className="brand__icon" />
            <span className="brand__gpm">{t('brand.gpm')}</span>
            <span className="brand__tabs">{t('brand.fuelTabs')}</span>
          </a>
          <p>{t('brand.tagline')}</p>
        </div>
        <div>
          <h3>{t('footer.quickLinks')}</h3>
          {navKeys.map((key) => (
            <a key={key} href={`#${key}`}>
              {t(`nav.${key}`)}
            </a>
          ))}
        </div>
        <div>
          <h3>{t('footer.contact')}</h3>
          <span>{t('contact.phoneValue')}</span>
          <span>{t('contact.person')}</span>
          <span>{t('contact.location')}</span>
        </div>
        <div>
          <h3>{t('footer.social')}</h3>
          {socialKeys.map((key) => (
            <a key={key} href="#hero">
              {t(`footer.${key}`)}
            </a>
          ))}
        </div>
      </div>
      <div className="container footer__bottom">{t('footer.copyright')}</div>
    </footer>
  );
};

export default Footer;
