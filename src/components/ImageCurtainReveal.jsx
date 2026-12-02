import { motion, useReducedMotion } from 'framer-motion';

/**
 * Luxury editorial curtain reveal for photographs:
 * Unmasks gently from bottom to top while settling from a slight zoom.
 */
export default function ImageCurtainReveal({
  children,
  className = '',
  delay = 0
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        clipPath: 'inset(7% 0% 0% 0%)',
        scale: 1.035
      }}
      whileInView={{
        opacity: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
        scale: 1
      }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={`overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}
