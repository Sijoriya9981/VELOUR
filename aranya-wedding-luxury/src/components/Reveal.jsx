import { motion } from 'framer-motion';

/**
 * Reveal — wraps children in a clipped rise-and-fade entrance, triggered
 * once when the element scrolls into view. This is the base motion unit
 * used across every section for consistency.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 40,
  duration = 0.9,
  className = '',
  as = 'div',
  once = true,
}) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.3 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}
