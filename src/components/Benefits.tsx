import { motion } from 'framer-motion';
import { Banknote, Flame, Gauge, HeartPulse, Leaf, ShieldCheck, Snowflake, Sparkles, Thermometer, Wrench } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

type Benefit = {
  title: string;
  description: string;
};

const icons = [Flame, Gauge, Leaf, Wrench, ShieldCheck, Thermometer, Snowflake, Sparkles, Banknote, HeartPulse];

const Benefits = () => {
  const { t } = useTranslation();
  const benefits = t('benefits.items', { returnObjects: true }) as unknown as Benefit[];
  const animation = useScrollAnimation();

  return (
    <section className="section benefits" id="benefits">
      <div className="container">
        <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-120px' }} variants={animation.fadeUp}>
          <h2>{t('benefits.title')}</h2>
          <p>{t('benefits.subtitle')}</p>
        </motion.div>
        <motion.div className="benefits__grid" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={animation.stagger}>
          {benefits.map((benefit, index) => {
            const Icon = icons[index];
            return (
              <motion.article key={benefit.title} className="glass-card benefit-card" variants={animation.fadeUp} whileHover={{ y: -8, scale: 1.03 }}>
                <Icon aria-hidden="true" />
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;
