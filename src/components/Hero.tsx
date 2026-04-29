import { motion } from 'framer-motion';
import Product3D from './Product3D';
import { useTranslation } from 'react-i18next';

type Metric = {
  value: string;
  label: string;
};

const Hero = () => {
  const { t } = useTranslation();
  const metrics = t('hero.metrics', { returnObjects: true }) as unknown as Metric[];

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero section" id="hero">
      <div className="hero__grid-pattern" aria-hidden="true" />
      <div className="particles" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <motion.span
            key={index}
            style={{ left: `${(index * 37) % 100}%`, top: `${20 + ((index * 19) % 70)}%` }}
            animate={{ y: [-10, -90], opacity: [0, 0.85, 0] }}
            transition={{ duration: 8 + (index % 5), repeat: Infinity, delay: index * 0.35, ease: 'linear' }}
          />
        ))}
      </div>
      <div className="container hero__inner">
        <motion.div className="hero__copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <motion.div className="badge badge--green" animate={{ scale: [1, 1.035, 1] }} transition={{ repeat: Infinity, duration: 2.2 }}>
            <span aria-hidden="true">{t('hero.badgeIcon')}</span>
            {t('hero.badge')}
          </motion.div>
          <h1>
            {t('hero.titleBefore')}
            <span className="gold-gradient">{t('hero.titleHighlight')}</span>
            {t('hero.titleAfter')}
          </h1>
          <p className="hero__subtitle">{t('hero.subtitle')}</p>
          <div className="hero__metrics">
            {metrics.map((metric) => (
              <div className="metric" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
          <div className="hero__buttons">
            <button type="button" className="btn btn--gold" onClick={() => scrollTo('pricing')}>
              {t('hero.primary')}
            </button>
            <button type="button" className="btn btn--outline" onClick={() => scrollTo('benefits')}>
              {t('hero.secondary')}
            </button>
          </div>
        </motion.div>
        <Product3D />
      </div>
    </section>
  );
};

export default Hero;
