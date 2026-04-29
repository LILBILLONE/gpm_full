import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import productImage from '../assets/gpm-fuel-tabs-pack.svg';
import { useTranslation } from 'react-i18next';

const Product3D = () => {
  const { t } = useTranslation();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(x, [0, 1], [-15, 15]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), { stiffness: 120, damping: 18 });
  const glowX = useTransform(x, [0, 1], ['44%', '58%']);
  const shadowX = useTransform(x, [0, 1], [-28, 28]);

  return (
    <motion.div
      className="product-scene"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left) / rect.width);
        y.set((event.clientY - rect.top) / rect.height);
      }}
      onMouseLeave={() => {
        x.set(0.5);
        y.set(0.5);
      }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <motion.div className="product-scene__glow" style={{ left: glowX }} />
      <motion.div
        className="product-card"
        style={{ rotateX, rotateY }}
        animate={{ y: [0, -15, 0] }}
        whileHover={{ scale: 1.05 }}
        transition={{ y: { repeat: Infinity, duration: 3, ease: 'easeInOut' }, scale: { duration: 0.25 } }}
      >
        <img src={productImage} alt={t('hero.imageAlt')} loading="lazy" />
        <motion.span className="product-card__shine" animate={{ x: ['-140%', '140%'] }} transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }} />
      </motion.div>
      <motion.div className="product-scene__shadow" style={{ x: shadowX }} />
    </motion.div>
  );
};

export default Product3D;
