import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiX, FiAward } from 'react-icons/fi';

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  year: string;
  image: string | null;
}

interface CertificateProps {
  isDark: boolean;
}

// Data sertifikat — ganti image dengan path file gambar kamu
const certificates: Certificate[] = [
  {
    id: 1,
    title: 'Sertifikat Gemini Educator',
    issuer: 'Gemini Google',
    year: '2025',
    image: '/certificates/cert-1.jpg', // Ganti dengan path gambar sertifikatmu
  },
  {
    id: 2,
    title: 'Sertifikat HUAWEI Certified ICT Associate',
    issuer: 'HUAWEI',
    year: '2025',
    image: '/certificates/cert-2.jpg', // Ganti dengan path gambar sertifikatmu
  },
  {
    id: 3,
    title: 'Sertifikat HUAWEI Certified ICT CRA',
    issuer: 'HUAWEI',
    year: '2025',
    image: '/certificates/cert-3.jpg', // Ganti dengan path gambar sertifikatmu
  },
  {
    id: 4,
    title: 'Sertifikat Kompetensi 4',
    issuer: 'Nama Lembaga',
    year: '2023',
    image: null,
  },
  {
    id: 5,
    title: 'Sertifikat Kompetensi 5',
    issuer: 'Nama Lembaga',
    year: '2022',
    image: null,
  },
];

const Certificate: React.FC<CertificateProps> = ({ isDark }) => {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const accentColor = isDark ? '#22c55e' : '#2563eb';
  const accentBg    = isDark ? 'rgba(34,197,94,0.1)' : 'rgba(37,99,235,0.08)';

  const glass = {
    background: isDark ? 'rgba(15,23,42,0.55)' : 'rgba(255,255,255,0.65)',
    border: `1px solid ${isDark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.55)'}`,
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
  };

  const CARD_WIDTH = 260;
  const CARD_GAP   = 16;

  const scrollTo = (index: number) => {
    const clamped = Math.max(0, Math.min(index, certificates.length - 1));
    setCurrentIndex(clamped);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({
        left: clamped * (CARD_WIDTH + CARD_GAP),
        behavior: 'smooth',
      });
    }
  };

  const prev = () => scrollTo(currentIndex - 1);
  const next = () => scrollTo(currentIndex + 1);

  // Placeholder card ketika tidak ada gambar
  const PlaceholderCard = (_: { cert: Certificate }) => (
    <div style={{
      width: '100%',
      aspectRatio: '4/3',
      background: isDark
        ? 'linear-gradient(135deg, rgba(34,197,94,0.08) 0%, rgba(14,165,233,0.08) 100%)'
        : 'linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(124,58,237,0.08) 100%)',
      border: `2px dashed ${isDark ? 'rgba(34,197,94,0.2)' : 'rgba(37,99,235,0.2)'}`,
      borderRadius: '12px',
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      color: accentColor,
      fontSize: '0.8rem',
      padding: '1rem',
      textAlign: 'center' as const,
    }}>
      <FiAward style={{ fontSize: '2.5rem', opacity: 0.5 }} />
      <span style={{ opacity: 0.5 }}>Gambar Sertifikat</span>
    </div>
  );

  return (
    <div style={{ marginTop: '0' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <span style={{
            display: 'inline-block',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase' as const,
            color: accentColor,
            marginBottom: '0.3rem',
          }}>
            — Sertifikasi
          </span>
          <h3 style={{
            fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
            fontWeight: 800,
            color: isDark ? '#f1f5f9' : '#0f172a',
            letterSpacing: '-0.02em',
          }}>
            Sertifikat Kompetensi
          </h3>
        </div>

        {/* Nav buttons */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={prev}
            disabled={currentIndex === 0}
            className="cursor-target"
            style={{
              width: 38, height: 38,
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: currentIndex === 0 ? 'transparent' : accentBg,
              border: `1px solid ${currentIndex === 0
                ? isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
                : accentColor}`,
              color: currentIndex === 0
                ? isDark ? '#334155' : '#cbd5e1'
                : accentColor,
              cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
              fontSize: '1rem',
              transition: 'all 0.2s ease',
            }}
          >
            <FiChevronLeft />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={next}
            disabled={currentIndex === certificates.length - 1}
            className="cursor-target"
            style={{
              width: 38, height: 38,
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: currentIndex === certificates.length - 1 ? 'transparent' : accentBg,
              border: `1px solid ${currentIndex === certificates.length - 1
                ? isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
                : accentColor}`,
              color: currentIndex === certificates.length - 1
                ? isDark ? '#334155' : '#cbd5e1'
                : accentColor,
              cursor: currentIndex === certificates.length - 1 ? 'not-allowed' : 'pointer',
              fontSize: '1rem',
              transition: 'all 0.2s ease',
            }}
          >
            <FiChevronRight />
          </motion.button>
        </div>
      </div>

      {/* Carousel track */}
      <div
        ref={carouselRef}
        style={{
          display: 'flex',
          gap: `${CARD_GAP}px`,
          overflowX: 'auto',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          paddingBottom: '0.5rem',
          scrollSnapType: 'x mandatory',
        }}
      >
        {certificates.map((cert, i) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -6, scale: 1.02 }}
            onClick={() => setSelected(cert)}
            className="cursor-target"
            style={{
              ...glass,
              minWidth: `${CARD_WIDTH}px`,
              maxWidth: `${CARD_WIDTH}px`,
              borderRadius: '16px',
              padding: '1rem',
              cursor: 'pointer',
              scrollSnapAlign: 'start',
              flexShrink: 0,
              overflow: 'hidden',
              boxShadow: isDark ? '0 4px 24px rgba(0,0,0,0.3)' : '0 4px 24px rgba(0,0,0,0.07)',
              transition: 'box-shadow 0.25s ease',
            }}
          >
            {/* Gambar / placeholder */}
           <div style={{
                width: '100%',
                aspectRatio: '4/3',
                borderRadius: '10px',
                overflow: 'hidden',
                marginBottom: '0.75rem',
                background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)',
                flexShrink: 0,
              }}>
                {cert.image ? (
                  <img
                    src={cert.image}
                    alt={cert.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                ) : (
                  <PlaceholderCard cert={cert} />
                )}
              </div>

            {/* Info */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              <span style={{
                width: 28, height: 28, borderRadius: '8px',
                background: accentBg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: accentColor, fontSize: '0.85rem', flexShrink: 0,
              }}>
                <FiAward />
              </span>
              <div>
                <p style={{
                  fontSize: '0.82rem', fontWeight: 700,
                  color: isDark ? '#f1f5f9' : '#0f172a',
                  lineHeight: 1.3, marginBottom: '0.15rem',
                }}>
                  {cert.title}
                </p>
                <p style={{ fontSize: '0.73rem', color: isDark ? '#64748b' : '#94a3b8' }}>
                  {cert.issuer} · {cert.year}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Dot indicator */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.4rem', marginTop: '1rem' }}>
        {certificates.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            style={{
              width: i === currentIndex ? 20 : 6,
              height: 6,
              borderRadius: '9999px',
              background: i === currentIndex ? accentColor : isDark ? '#334155' : '#cbd5e1',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.85)',
              zIndex: 999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 20 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                ...glass,
                borderRadius: '20px',
                padding: '1.5rem',
                maxWidth: '680px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                position: 'relative',
                marginTop: '64px',
              }}
            >
              {/* Close button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelected(null)}
                style={{
                  position: 'absolute',
                  top: '1rem', right: '1rem',
                  width: 34, height: 34,
                  borderRadius: '50%',
                  background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                  border: 'none',
                  color: isDark ? '#94a3b8' : '#475569',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', fontSize: '1rem', zIndex: 10,
                }}
              >
                <FiX />
              </motion.button>

              {/* Gambar besar */}
              {selected.image ? (
              <img
                src={selected.image}
                alt={selected.title}
                style={{
                  width: '100%',
                  maxHeight: '60vh',
                  objectFit: 'contain',
                  borderRadius: '12px',
                  marginBottom: '1.25rem',
                  display: 'block',
                }}
              />
              ) : (
                <div style={{ marginBottom: '1.25rem' }}>
                  <PlaceholderCard cert={selected} />
                </div>
              )}

              {/* Info */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{
                  width: 40, height: 40, borderRadius: '10px',
                  background: accentBg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: accentColor, fontSize: '1.1rem', flexShrink: 0,
                }}>
                  <FiAward />
                </span>
                <div>
                  <p style={{
                    fontSize: '1rem', fontWeight: 700,
                    color: isDark ? '#f1f5f9' : '#0f172a',
                    marginBottom: '0.2rem',
                  }}>
                    {selected.title}
                  </p>
                  <p style={{ fontSize: '0.85rem', color: isDark ? '#64748b' : '#94a3b8' }}>
                    {selected.issuer} · {selected.year}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Certificate;