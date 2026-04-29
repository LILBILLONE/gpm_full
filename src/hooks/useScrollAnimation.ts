import { useMemo } from 'react';
import type { Variants } from 'framer-motion';

export const useScrollAnimation = () =>
  useMemo(
    () => ({
      fadeUp: {
        hidden: { opacity: 0, y: 34 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
      } satisfies Variants,
      stagger: {
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } },
      } satisfies Variants,
    }),
    [],
  );
