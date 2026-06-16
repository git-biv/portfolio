import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { aboutDescription, personalInfo } from '../../data/portfolio';
import { FiUser, FiCode, FiGlobe } from 'react-icons/fi';
import AvatarEyes from './AvatarEyes';

interface AboutProps {
  isDark: boolean;
}

const highlights = [
  { icon: FiUser, title: 'IT Support', desc: 'Troubleshooting & technical maintenance' },
  { icon: FiCode, title: 'Developer', desc: 'Web development & scripting' },
  { icon: FiGlobe, title: 'Designer', desc: 'Visual identity & creative work' },
];

const About: React.FC<AboutProps> = ({ isDark }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const glass = {
    background: isDark ? 'rgba(15,23,42,0.6)' : 'rgba(255,255,255,0.65)',
    border: `1px solid ${isDark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.5)'}`,
    boxShadow: isDark ? '0 8px 32px rgba(0,0,0,0.35)' : '0 8px 32px rgba(0,0,0,0.08)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
  };

  return (
    <section
      id="about"
      ref={ref}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '6rem 0 4rem',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 1.5rem', width: '100%' }}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: isDark ? '#22c55e' : '#2563eb',
              marginBottom: '0.6rem',
            }}
          >
            — About Me
          </span>
          <h2
            style={{
              fontSize: 'clamp(1.9rem, 4vw, 3rem)',
              fontWeight: 800,
              color: isDark ? '#f1f5f9' : '#0f172a',
              letterSpacing: '-0.02em',
            }}
          >
            Who Am I?
          </h2>
        </motion.div>

        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            ...glass,
            borderRadius: '24px',
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
            marginBottom: '1.5rem',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'auto 1fr',
              gap: '2rem',
              alignItems: 'start',
            }}
            className="about-inner"
          >
            {/* Avatar placeholder */}
            <div style={{ flexShrink: 0, width: '250px' }}>
  <AvatarEyes isDark={isDark} />
</div>

            {/* Text */}
            <div>
              <h3
                style={{
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  color: isDark ? '#f1f5f9' : '#0f172a',
                  marginBottom: '0.25rem',
                }}
              >
                {personalInfo.name}
              </h3>
              <p
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: isDark ? '#22c55e' : '#2563eb',
                  marginBottom: '1rem',
                }}
              >
                {personalInfo.title}
              </p>
              <p
                style={{
                  fontSize: '0.975rem',
                  lineHeight: 1.8,
                  color: isDark ? '#94a3b8' : '#475569',
                }}
              >
                {aboutDescription}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Highlight cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1rem',
          }}
          className="about-highlights"
        >
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.55, delay: 0.2 + i * 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
              style={{
                ...glass,
                borderRadius: '16px',
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                cursor: 'default',
              }}
            >
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '10px',
                  background: isDark ? 'rgba(34,197,94,0.12)' : 'rgba(37,99,235,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isDark ? '#22c55e' : '#2563eb',
                  fontSize: '1.15rem',
                }}
              >
                <item.icon />
              </span>
              <p style={{ fontWeight: 700, fontSize: '0.95rem', color: isDark ? '#f1f5f9' : '#0f172a' }}>
                {item.title}
              </p>
              <p style={{ fontSize: '0.82rem', color: isDark ? '#94a3b8' : '#64748b' }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .about-inner { grid-template-columns: auto 1fr; }
        .about-highlights { grid-template-columns: repeat(3, 1fr); }

        @media (max-width: 640px) {
          .about-inner { grid-template-columns: 1fr !important; }
          .about-highlights { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default About;
