import { Check, ShieldCheck, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import productImage from '../assets/gpm-fuel-tabs-pack.svg';

type Package = {
  name: string;
  quantity: string;
  price: string;
  messageName: string;
  bullets: string[];
};

const whatsappBase = 'https://wa.me/18299160474?text=';

const Pricing = () => {
  const { t } = useTranslation();
  const packages = t('pricing.packages', { returnObjects: true }) as unknown as Package[];

  const createLink = (name: string) =>
    `${whatsappBase}${encodeURIComponent(t('pricing.whatsappMessage', { packageName: name }))}`;

  return (
    <section className="section pricing" id="pricing">
      <div className="container">
        <motion.div className="section-heading" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}>
          <div className="badge badge--gold">
            <span aria-hidden="true">{t('pricing.badgeIcon')}</span>
            {t('pricing.badge')}
          </div>
          <h2>{t('pricing.title')}</h2>
          <p>{t('pricing.subtitle')}</p>
        </motion.div>
        <div className="pricing__grid">
          {packages.map((item, index) => {
            const popular = index === 1;
            return (
              <motion.article
                key={item.name}
                className={`price-card glass-card ${popular ? 'price-card--popular' : ''}`}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
              >
                {popular && <div className="price-card__badge">{t('pricing.popularBadge')}</div>}
                {index === 2 && <div className="price-card__value">{t('pricing.bestValue')}</div>}
                <img src={productImage} alt={t('hero.imageAlt')} loading="lazy" />
                <h3>
                  {item.name}
                  {popular && <Star aria-hidden="true" fill="currentColor" />}
                </h3>
                <p className="price-card__quantity">{item.quantity}</p>
                <div className="price-card__price">
                  {popular && <span>{t('pricing.oldPrice')}</span>}
                  <strong>{item.price}</strong>
                </div>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>
                      <Check aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <motion.a
                  href={createLink(item.messageName)}
                  target="_blank"
                  rel="noreferrer"
                  className={`btn ${popular ? 'btn--gold' : 'btn--outline-gold'}`}
                  whileHover={{ scale: 1.035 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {popular ? t('pricing.wantPackage') : t('pricing.orderWhatsapp')}
                </motion.a>
              </motion.article>
            );
          })}
        </div>
        <p className="pricing__secure">
          <ShieldCheck aria-hidden="true" />
          {t('pricing.secure')}
        </p>
      </div>
    </section>
  );
};

export default Pricing;
