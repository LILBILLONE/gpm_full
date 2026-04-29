import { motion } from 'framer-motion';
import { Fuel, Sparkles, TrendingDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import benefitsCampaign from '../assets/gpm-benefits-campaign.jpeg';
import savingsCampaign from '../assets/gpm-savings-campaign.jpeg';

type CampaignCard = {
  eyebrow: string;
  title: string;
  description: string;
  imageAlt: string;
};

const CampaignShowcase = () => {
  const { t } = useTranslation();
  const cards = t('campaign.cards', { returnObjects: true }) as unknown as CampaignCard[];
  const images = [benefitsCampaign, savingsCampaign];
  const icons = [Fuel, TrendingDown];

  return (
    <section className="section campaign" aria-labelledby="campaign-title">
      <div className="container campaign__inner">
        <motion.div
          className="campaign__copy"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.65 }}
        >
          <div className="badge badge--green">
            <Sparkles aria-hidden="true" />
            {t('campaign.badge')}
          </div>
          <h2 id="campaign-title">{t('campaign.title')}</h2>
          <p>{t('campaign.subtitle')}</p>
        </motion.div>

        <div className="campaign__grid">
          {cards.map((card, index) => {
            const Icon = icons[index];
            return (
              <motion.article
                className="campaign-card"
                key={card.title}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ y: -8 }}
              >
                <img src={images[index]} alt={card.imageAlt} loading="lazy" />
                <div className="campaign-card__scrim" />
                <div className="campaign-card__content">
                  <span>
                    <Icon aria-hidden="true" />
                    {card.eyebrow}
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CampaignShowcase;
