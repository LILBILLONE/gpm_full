import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const WhatsAppButton = () => {
  const { t } = useTranslation();

  return (
    <motion.a
      className="whatsapp-float"
      href={`https://wa.me/18299160474?text=${encodeURIComponent(t('whatsapp.message'))}`}
      target="_blank"
      rel="noreferrer"
      aria-label={t('whatsapp.label')}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.5 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
    >
      <span className="whatsapp-float__ping" aria-hidden="true" />
      <span className="whatsapp-float__ping whatsapp-float__ping--late" aria-hidden="true" />
      <MessageCircle aria-hidden="true" />
      <span className="whatsapp-float__tooltip">{t('whatsapp.tooltip')}</span>
    </motion.a>
  );
};

export default WhatsAppButton;
