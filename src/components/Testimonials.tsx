import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

type Testimonial = {
  name: string;
  city: string;
  quote: string;
};

const Testimonials = () => {
  const { t } = useTranslation();
  const testimonials = t('testimonials.items', { returnObjects: true }) as unknown as Testimonial[];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = testimonials[index];

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % testimonials.length), 4000);
    return () => window.clearInterval(timer);
  }, [paused, testimonials.length]);

  const goTo = (nextIndex: number) => setIndex((nextIndex + testimonials.length) % testimonials.length);

  return (
    <section className="section testimonials" id="testimonials" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="container testimonials__inner">
        <div className="section-heading">
          <h2>{t('testimonials.title')}</h2>
          <p>{t('testimonials.subtitle')}</p>
          <div className="stars" aria-hidden="true">{Array.from({ length: 5 }, (_, star) => <Star key={star} fill="currentColor" />)}</div>
        </div>
        <div className="testimonial-shell">
          <button type="button" className="icon-button" aria-label={t('testimonials.previous')} onClick={() => goTo(index - 1)}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <div className="testimonial-stage">
            <AnimatePresence mode="wait">
              <motion.article
                key={active.name}
                className="testimonial-card glass-card"
                initial={{ opacity: 0, x: 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -36 }}
                transition={{ duration: 0.35 }}
              >
                <div className="testimonial-card__avatar" aria-hidden="true">{active.name.slice(0, 2)}</div>
                <div className="stars stars--small" aria-hidden="true">{Array.from({ length: 5 }, (_, star) => <Star key={star} fill="currentColor" />)}</div>
                <p>{active.quote}</p>
                <h3>{active.name}</h3>
                <span>{active.city}</span>
              </motion.article>
            </AnimatePresence>
          </div>
          <button type="button" className="icon-button" aria-label={t('testimonials.next')} onClick={() => goTo(index + 1)}>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
        <div className="dots">
          {testimonials.map((testimonial, dotIndex) => (
            <button
              key={testimonial.name}
              type="button"
              className={dotIndex === index ? 'active' : ''}
              aria-label={`${t('testimonials.goTo')} ${dotIndex + 1}`}
              onClick={() => goTo(dotIndex)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
