import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiExternalLink, FiGithub, FiFolder } from 'react-icons/fi';

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  image: string | null;
  github: string | null;
  demo: string | null;
  year: string;
}

interface ProjectsProps {
  isDark: boolean;
}

// Data project — sesuaikan dengan project kamu
const projects: Project[] = [
  {
    id: 1,
    title: 'Setting Lab-Komputer',
    description: 'Deskripsi singkat tentang project ini. Apa yang dibuat, teknologi yang dipakai, dan masalah yang diselesaikan.',
    tech: ['OS Kali Linux', 'LAN', 'Mikrotik'],
    image: '/projects/project-1.jpg',
    github: 'https://github.com/git-biv',
    demo: null,
    year: '2025',
  },
  {
    id: 2,
    title: 'Menggunakan Adobe Illustrator',
    description: 'Membuat Typography dengan Adobe Illustrator.',
    tech: ['Adobe Illustrator'],
    image: '/projects/project-2.jpg',
    github: 'https://github.com/git-biv',
    demo: null,
    year: '2024',
  },
  {
    id: 3,
    title: 'Dokumentasi Kegiatan Wisuda',
    description: 'Menjadi panitia acara kegiatan wisuda SMK sebagai Dokumentasi.',
    tech: ['Camera Canon 300D', 'Camera Sony NX800'],
    image: '/projects/project-3.jpg',
    github: null,
    demo: null,
    year: '2023',
  },
];

const Projects: React.FC<ProjectsProps> = ({ isDark }) => {
  const [selected, setSelected] = useState<Project | null>(null);

  const accentColor = isDark ? '#22c55e' : '#2563eb';
  const accentBg    = isDark ? 'rgba(34,197,94,0.1)'  : 'rgba(37,99,235,0.08)';
  const accentBorder= isDark ? 'rgba(34,197,94,0.2)'  : 'rgba(37,99,235,0.15)';

  const glass = {
    background: isDark ? 'rgba(15,23,42,0.55)' : 'rgba(255,255,255,0.65)',
    border: `1px solid ${isDark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.55)'}`,
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '1.5rem' }}>
        <span style={{
          display: 'inline-block',
          fontSize: '0.78rem',
          fontWeight: 700,
          letterSpacing: '0.12em',
          textTransform: 'uppercase' as const,
          color: accentColor,
          marginBottom: '0.3rem',
        }}>
          — Projects
        </span>
        <h3 style={{
          fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
          fontWeight: 800,
          color: isDark ? '#f1f5f9' : '#0f172a',
          letterSpacing: '-0.02em',
        }}>
          Project yang Pernah Dikerjakan
        </h3>
      </div>

      {/* Project grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1rem',
      }}>
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -6 }}
            onClick={() => setSelected(project)}
            className="cursor-target"
            style={{
              ...glass,
              borderRadius: '16px',
              overflow: 'hidden',
              cursor: 'pointer',
              boxShadow: isDark ? '0 4px 24px rgba(0,0,0,0.3)' : '0 4px 24px rgba(0,0,0,0.07)',
            }}
          >
            {/* Gambar / placeholder */}
            <div style={{
              width: '100%',
              aspectRatio: '16/9',
              background: isDark
                ? 'linear-gradient(135deg, rgba(34,197,94,0.06), rgba(14,165,233,0.06))'
                : 'linear-gradient(135deg, rgba(37,99,235,0.06), rgba(124,58,237,0.06))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}>
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              ) : (
                <FiFolder style={{ fontSize: '2.5rem', color: accentColor, opacity: 0.3 }} />
              )}
            </div>

            {/* Info */}
            <div style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <p style={{
                  fontSize: '0.92rem', fontWeight: 700,
                  color: isDark ? '#f1f5f9' : '#0f172a',
                }}>
                  {project.title}
                </p>
                <span style={{ fontSize: '0.73rem', color: isDark ? '#64748b' : '#94a3b8' }}>
                  {project.year}
                </span>
              </div>

              <p style={{
                fontSize: '0.8rem',
                color: isDark ? '#94a3b8' : '#475569',
                lineHeight: 1.6,
                marginBottom: '0.75rem',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical' as const,
                overflow: 'hidden',
              }}>
                {project.description}
              </p>

              {/* Tech tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: '0.35rem' }}>
                {project.tech.map(t => (
                  <span key={t} style={{
                    padding: '0.2rem 0.6rem',
                    borderRadius: '9999px',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    background: accentBg,
                    color: accentColor,
                    border: `1px solid ${accentBorder}`,
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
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
                maxWidth: '600px',
                width: '100%',
                maxHeight: '80vh',
                overflowY: 'auto',
                position: 'relative',
                marginTop: '64px',
              }}
            >
              {/* Close */}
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

              {/* Gambar */}
              <div style={{
                width: '100%',
                aspectRatio: '16/9',
                borderRadius: '12px',
                overflow: 'hidden',
                marginBottom: '1.25rem',
                background: isDark
                  ? 'linear-gradient(135deg, rgba(34,197,94,0.06), rgba(14,165,233,0.06))'
                  : 'linear-gradient(135deg, rgba(37,99,235,0.06), rgba(124,58,237,0.06))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {selected.image ? (
                  <img
                    src={selected.image}
                    alt={selected.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                ) : (
                  <FiFolder style={{ fontSize: '3rem', color: accentColor, opacity: 0.25 }} />
                )}
              </div>

              {/* Detail */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <p style={{ fontSize: '1.1rem', fontWeight: 700, color: isDark ? '#f1f5f9' : '#0f172a' }}>
                  {selected.title}
                </p>
                <span style={{ fontSize: '0.8rem', color: isDark ? '#64748b' : '#94a3b8' }}>
                  {selected.year}
                </span>
              </div>

              <p style={{
                fontSize: '0.88rem',
                color: isDark ? '#94a3b8' : '#475569',
                lineHeight: 1.7,
                marginBottom: '1rem',
              }}>
                {selected.description}
              </p>

              {/* Tech tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: '0.35rem', marginBottom: '1.25rem' }}>
                {selected.tech.map(t => (
                  <span key={t} style={{
                    padding: '0.25rem 0.7rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    background: accentBg,
                    color: accentColor,
                    border: `1px solid ${accentBorder}`,
                  }}>
                    {t}
                  </span>
                ))}
              </div>

              
                {/* Links */}
<div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' as const }}>
  {selected.github !== null && (
    
    <a  href={selected.github ?? '#'}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
        padding: '0.5rem 1rem',
        borderRadius: '10px',
        fontSize: '0.85rem', fontWeight: 600,
        background: accentBg,
        color: accentColor,
        border: `1px solid ${accentBorder}`,
        textDecoration: 'none',
      }}
    >
      <FiGithub /> GitHub
    </a>
  )}
  {selected.demo !== null && (
    
    <a  href={selected.demo ?? '#'}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
        padding: '0.5rem 1rem',
        borderRadius: '10px',
        fontSize: '0.85rem', fontWeight: 600,
        background: isDark ? '#22c55e' : '#2563eb',
        color: '#fff',
        border: 'none',
        textDecoration: 'none',
      }}
    >
      <FiExternalLink /> Live Demo
    </a>
  )}
</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects;