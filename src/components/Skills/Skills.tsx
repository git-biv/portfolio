import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { skills } from '../../data/portfolio';
import {
  FaHtml5, FaCss3Alt, FaJs, FaPython, FaPhp, FaReact, FaGithub,
} from 'react-icons/fa';
import { FaMicrosoft } from 'react-icons/fa6';
import { SiCplusplus, SiMysql, SiCanva } from 'react-icons/si';
import photoshopImg from '../../assets/photoshop.png';
import illustratorImg from '../../assets/illustrator.png';
import Certificate from './Certificate';
import Projects from './Projects';

interface SkillsProps {
  isDark: boolean;
}

const skillIconMap: Record<string, { icon: React.ElementType | null; color: string; img?: string }> = {
  HTML:               { icon: FaHtml5 as React.ElementType,     color: '#E44D26' },
  CSS:                { icon: FaCss3Alt as React.ElementType,   color: '#264DE4' },
  JavaScript:         { icon: FaJs as React.ElementType,        color: '#F7DF1E' },
  Python:             { icon: FaPython as React.ElementType,    color: '#3572A5' },
  PHP:                { icon: FaPhp as React.ElementType,       color: '#8892BE' },
  'C++':              { icon: SiCplusplus as React.ElementType, color: '#00599C' },
  React:              { icon: FaReact as React.ElementType,     color: '#61DAFB' },
  MySQL:              { icon: SiMysql as React.ElementType,     color: '#4479A1' },
  'Microsoft Office': { icon: FaMicrosoft as React.ElementType, color: '#D83B01' },
  Photoshop:          { icon: null, color: '#31A8FF', img: photoshopImg },
  Illustrator:        { icon: null, color: '#FF9A00', img: illustratorImg },
  Canva:              { icon: SiCanva as React.ElementType,     color: '#00C4CC' },
};

const tabs = [
  { id: 'techstack',    label: '— Tech Stack'   },
  { id: 'certificates', label: '— Certificates' },
  { id: 'projects',     label: '— Projects'     },
];

const Skills: React.FC<SkillsProps> = ({ isDark }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [activeTab, setActiveTab] = useState('techstack');

  const accentColor  = isDark ? '#22c55e' : '#2563eb';
  const accentBg     = isDark ? 'rgba(34,197,94,0.1)'  : 'rgba(37,99,235,0.08)';
  const accentBorder = isDark ? 'rgba(34,197,94,0.25)' : 'rgba(37,99,235,0.2)';

  const glass = {
    background: isDark ? 'rgba(15,23,42,0.55)' : 'rgba(255,255,255,0.65)',
    border: `1px solid ${isDark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.55)'}`,
    boxShadow: isDark ? '0 4px 24px rgba(0,0,0,0.3)' : '0 4px 24px rgba(0,0,0,0.07)',
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
  };

  return (
    <section
      id="skills"
      ref={ref}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'flex-start',
        padding: '6rem 0 4rem',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem', width: '100%' }}>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '2.5rem' }}
        >
          <h2 style={{
            fontSize: 'clamp(1.9rem, 4vw, 3rem)',
            fontWeight: 800,
            color: isDark ? '#f1f5f9' : '#0f172a',
            letterSpacing: '-0.02em',
            marginBottom: '0.75rem',
          }}>
            Skills & Portfolio
          </h2>
          <p style={{
            fontSize: '1rem',
            color: isDark ? '#94a3b8' : '#475569',
            maxWidth: '480px',
            margin: '0 auto',
          }}>
            Technologies, certifications, and projects I have worked on.
          </p>
        </motion.div>

        {/* Tab selector */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            display: 'flex',
            gap: '0.5rem',
            marginBottom: '2rem',
            flexWrap: 'wrap' as const,
            justifyContent: 'center',
          }}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="cursor-target"
                style={{
                  padding: '0.5rem 1.2rem',
                  borderRadius: '9999px',
                  fontSize: '0.85rem',
                  fontWeight: isActive ? 700 : 500,
                  fontFamily: "'Fira Code', 'Consolas', monospace",
                  background: isActive ? accentBg : 'transparent',
                  color: isActive ? accentColor : isDark ? '#64748b' : '#94a3b8',
                  border: `1.5px solid ${isActive ? accentBorder : isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {tab.label}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Tab content */}
        <AnimatePresence mode="wait">

          {/* TECH STACK */}
          {activeTab === 'techstack' && (
            <motion.div
              key="techstack"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div
                className="skills-grid"
                style={{ display: 'grid', gap: '1rem' }}
              >
                {skills.map((skill, i) => {
                  const meta = skillIconMap[skill.name];
                  const Icon = meta?.icon || FaGithub;
                  const iconColor = meta?.color || '#64748b';

                  return (
                    <motion.div
                      key={skill.name}
                      className="cursor-target"
                      initial={{ opacity: 0, scale: 0.88, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -6, scale: 1.04 }}
                      style={{
                        ...glass,
                        borderRadius: '18px',
                        padding: '1.5rem 1rem',
                        display: 'flex',
                        flexDirection: 'column' as const,
                        alignItems: 'center',
                        gap: '0.85rem',
                        cursor: 'default',
                      }}
                    >
                      <div style={{
                        width: 56, height: 56,
                        borderRadius: '14px',
                        background: `${iconColor}18`,
                        border: `1px solid ${iconColor}28`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1.9rem',
                        color: iconColor,
                      }}>
                        {meta?.img ? (
                          <img
                            src={meta.img}
                            alt={skill.name}
                            style={{ width: '1.9rem', height: '1.9rem', objectFit: 'contain' }}
                          />
                        ) : (
                          Icon ? React.createElement(Icon as React.ElementType) : null
                        )}
                      </div>
                      <span style={{
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        color: isDark ? '#cbd5e1' : '#334155',
                        textAlign: 'center' as const,
                        lineHeight: 1.3,
                      }}>
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* CERTIFICATES */}
          {activeTab === 'certificates' && (
            <motion.div
              key="certificates"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Certificate isDark={isDark} />
            </motion.div>
          )}

          {/* PROJECTS */}
          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Projects isDark={isDark} />
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      <style>{`
        .skills-grid { grid-template-columns: repeat(4, 1fr); }
        @media (max-width: 900px) { .skills-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 540px) { .skills-grid { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </section>
  );
};

export default Skills;