import { Menu, X, Gauge } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const navKeys = ['benefits', 'pricing', 'testimonials', 'contact'] as const;

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const changeLanguage = (lng: 'es' | 'en') => {
    void i18n.changeLanguage(lng);
    setOpen(false);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <motion.header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      <a className="brand" href="#hero" aria-label={t('brand.name')}>
        <Gauge aria-hidden="true" className="brand__icon" />
        <span className="brand__gpm">{t('brand.gpm')}</span>
        <span className="brand__tabs">{t('brand.fuelTabs')}</span>
      </a>

      <nav className="navlinks" aria-label={t('brand.name')}>
        {navKeys.map((key) => (
          <button key={key} type="button" onClick={() => scrollTo(key)} className="navlink">
            {t(`nav.${key}`)}
          </button>
        ))}
      </nav>

      <div className="navbar__actions">
        <div className="lang-toggle" aria-label={t('nav.language')}>
          <button type="button" className={i18n.language === 'es' ? 'active' : ''} onClick={() => changeLanguage('es')}>
            {t('nav.es')}
          </button>
          <button type="button" className={i18n.language === 'en' ? 'active' : ''} onClick={() => changeLanguage('en')}>
            {t('nav.en')}
          </button>
        </div>
        <button type="button" className="btn btn--gold navbar__cta" onClick={() => scrollTo('pricing')}>
          {t('nav.order')}
        </button>
        <button
          type="button"
          className="icon-button navbar__menu"
          aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ opacity: 1, clipPath: 'circle(140% at 92% 6%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {navKeys.map((key) => (
              <button key={key} type="button" onClick={() => scrollTo(key)}>
                {t(`nav.${key}`)}
              </button>
            ))}
            <div className="lang-toggle lang-toggle--mobile" aria-label={t('nav.language')}>
              <button type="button" className={i18n.language === 'es' ? 'active' : ''} onClick={() => changeLanguage('es')}>
                {t('nav.es')}
              </button>
              <button type="button" className={i18n.language === 'en' ? 'active' : ''} onClick={() => changeLanguage('en')}>
                {t('nav.en')}
              </button>
            </div>
            <button type="button" className="btn btn--gold" onClick={() => scrollTo('pricing')}>
              {t('nav.order')}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
