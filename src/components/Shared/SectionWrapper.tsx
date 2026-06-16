import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import type { ReactNode } from 'react';

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
}

// Reusable section wrapper with scroll reveal animation
const SectionWrapper: React.FC<SectionWrapperProps> = ({ id, children, className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id={id}
      ref={ref}
      className={`relative z-10 ${className}`}
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '6rem 0 4rem' }}
    >
      <motion.div
        style={{ width: '100%' }}
        initial={{ opacity: 0, y: 32 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;
