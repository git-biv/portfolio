import { motion } from 'framer-motion';
import { useTypingAnimation } from '../../hooks/useTypingAnimation';
import { typingWords, personalInfo } from '../../data/portfolio';
import Lanyard from './Lanyard';

interface HomeProps {
  isDark: boolean;
}

const Home: React.FC<HomeProps> = ({ isDark }) => {
  const { displayText } = useTypingAnimation(typingWords);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: 'easeOut' as const },
  });

  return (
    <section
  id="home"
  style={{
    minHeight: '100vh',
    position: 'relative',
    zIndex: 10,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  }}
>
      {/* Lanyard — absolute di kanan, bebas overlap ke mana saja */}
      <div
        className="lanyard-desktop"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '50%',
          height: '100%',
          zIndex: 30,
          pointerEvents: 'auto',
        }}
      >
        {/* Lanyard dengan props untuk penyesuaian warna dan responsivitas */}
        <Lanyard position={[0, 0, 14]} gravity={[0, -40, 0]} fov={20} />
      </div>

      {/* Text content — di kiri, z-index lebih rendah */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1.5rem',
          width: '100%',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          paddingTop: '80px',
          paddingBottom: '2rem',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div style={{ maxWidth: '520px' }} className="home-text-col">

          {/* Eyebrow badge */}
          <motion.div {...fadeUp(0.1)}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.3rem 0.9rem',
                borderRadius: '9999px',
                fontSize: '0.78rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase' as const,
                background: isDark ? 'rgba(34,197,94,0.1)' : 'rgba(37,99,235,0.08)',
                border: `1px solid ${isDark ? 'rgba(34,197,94,0.25)' : 'rgba(37,99,235,0.2)'}`,
                color: isDark ? '#22c55e' : '#2563eb',
                marginBottom: '1.25rem',
              }}
            >
              <span style={{
                width: 6, height: 6,
                borderRadius: '50%',
                background: 'currentColor',
                display: 'inline-block',
              }} />
              Available for opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            {...fadeUp(0.18)}
            style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: isDark ? '#f1f5f9' : '#0f172a',
              marginBottom: '0.5rem',
            }}
          >
            {personalInfo.name}
          </motion.h1>

          {/* Typing animation */}
          <motion.div
            {...fadeUp(0.26)}
            style={{
              fontSize: 'clamp(1.1rem, 3vw, 1.7rem)',
              fontWeight: 600,
              marginBottom: '1rem',
              minHeight: '2.2em',
            }}
          >
            <span style={{ color: isDark ? '#94a3b8' : '#475569' }}>I'm a </span>
            <span
              style={{
                color: isDark ? '#22c55e' : '#2563eb',
                borderRight: `2px solid ${isDark ? '#22c55e' : '#2563eb'}`,
                paddingRight: '3px',
              }}
              className="cursor-blink"
            >
              {displayText}
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            {...fadeUp(0.34)}
            style={{
              fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
              color: isDark ? '#94a3b8' : '#475569',
              lineHeight: 1.7,
              maxWidth: '480px',
              marginBottom: '2rem',
            }}
          >
            {personalInfo.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            {...fadeUp(0.42)}
            style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' as const }}
          >
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('about')}
              className="cursor-target"
              style={{
                padding: '0.75rem 1.75rem',
                borderRadius: '12px',
                fontWeight: 600,
                fontSize: '0.95rem',
                background: isDark ? '#22c55e' : '#2563eb',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                boxShadow: `0 4px 18px ${isDark ? 'rgba(34,197,94,0.3)' : 'rgba(37,99,235,0.3)'}`,
              }}
            >
              About Me
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('contact')}
              className="cursor-target"
              style={{
                padding: '0.75rem 1.75rem',
                borderRadius: '12px',
                fontWeight: 600,
                fontSize: '0.95rem',
                background: 'transparent',
                color: isDark ? '#22c55e' : '#2563eb',
                border: `2px solid ${isDark ? 'rgba(34,197,94,0.45)' : 'rgba(37,99,235,0.4)'}`,
                cursor: 'pointer',
              }}
            >
              Contact Me
            </motion.button>

            <motion.a
              href="/cv-habib-alfiansyah.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="cursor-target"
              style={{
                padding: '0.75rem 1.75rem',
                borderRadius: '12px',
                fontWeight: 600,
                fontSize: '0.95rem',
                background: 'transparent',
                color: isDark ? '#22c55e' : '#2563eb',
                border: `2px solid ${isDark ? 'rgba(34,197,94,0.45)' : 'rgba(37,99,235,0.4)'}`,
                cursor: 'pointer',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              📄 View CV
            </motion.a>
          </motion.div>
        </div>
      </div>

      <style>{`
  @media (max-width: 900px) {
    .lanyard-desktop {
      position: relative !important;
      width: 100% !important;
      height: 100px !important;
      top: auto !important;
      right: auto !important;
    }
    .home-text-col {
      max-width: 100% !important;
    }
  }

  @media (max-width: 480px) {
    .lanyard-desktop {
      height: 100px !important;
    }
  }

  @keyframes blink {
    0%, 100% { border-color: currentColor; }
    50% { border-color: transparent; }
  }
  .cursor-blink {
    animation: blink 1s step-end infinite;
  }
`}</style>
    </section>
  );
};

export default Home;