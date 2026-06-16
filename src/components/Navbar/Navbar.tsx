import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSun, HiMoon, HiMenuAlt3, HiX } from 'react-icons/hi';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import avatarImg from '../../assets/avatar.webp';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const navItems = [
  { id: 'home',    label: '</home>',    href: '#home'    },
  { id: 'about',   label: '</about>',   href: '#about'   },
  { id: 'skills',  label: '</skills>',  href: '#skills'  },
  { id: 'contact', label: '</contact>', href: '#contact' },
];

const Navbar: React.FC<NavbarProps> = ({ isDark, onToggleTheme }) => {
  const [scrolled, setScrolled]         = useState(false);
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [avatarHovered, setAvatarHovered] = useState(false);
  const [isMobile, setIsMobile]         = useState(false);
  const activeSection = useScrollSpy(['home', 'about', 'skills', 'contact']);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (!isMobile) setMobileOpen(false);
  }, [isMobile]);

  // Kunci scroll body saat menu mobile terbuka
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    // Tutup menu dulu, lalu scroll setelah animasi selesai
    setMobileOpen(false);
    setTimeout(() => {
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  const accentColor  = isDark ? '#22c55e' : '#2563eb';
  const accentBorder = isDark ? 'rgba(34,197,94,0.2)' : 'rgba(37,99,235,0.15)';
  const accentBg     = isDark ? 'rgba(34,197,94,0.1)' : 'rgba(37,99,235,0.08)';

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 50,
        transition: 'background 0.35s ease, box-shadow 0.35s ease',
        background: scrolled
          ? isDark ? 'rgba(3,7,18,0.82)' : 'rgba(255,255,255,0.82)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled
          ? `1px solid ${isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)'}`
          : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.08)' : 'none',
      }}
    >
      {/* Main bar */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.25rem' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px',
          gap: '0.5rem',
        }}>

          {/* LEFT — Avatar */}
          <motion.div
            onHoverStart={() => setAvatarHovered(true)}
            onHoverEnd={() => setAvatarHovered(false)}
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            onClick={() => handleNavClick('#home')}
            style={{ cursor: 'pointer', flexShrink: 0 }}
            title="Habib Alfiansyah"
          >
            <motion.div
            animate={{ opacity: avatarHovered ? 0 : 1 }}
            transition={{ duration: 0.22 }}
            style={{
              width: 40,
              height: 50,
             
            }}
          >
            <img
              src={avatarImg}
              alt="Habib Alfiansyah"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </motion.div>
          </motion.div>

          {/* CENTER — Desktop nav */}
          {!isMobile && (
            <div style={{ display: 'flex', gap: '0.1rem', flex: 1, justifyContent: 'center' }}>
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.href)}
                    className="cursor-target"
                    style={{
                      padding: '0.35rem 0.85rem',
                      borderRadius: '6px',
                      fontSize: '0.82rem',
                      fontWeight: isActive ? 700 : 400,
                      fontFamily: "'Fira Code', 'Cascadia Code', 'Consolas', monospace",
                      background: 'transparent',
                      color: isActive ? accentColor : isDark ? '#64748b' : '#94a3b8',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* RIGHT — Theme toggle + hamburger */}
          <div style={{
            display: 'flex', alignItems: 'center',
            gap: '0.45rem', flexShrink: 0,
          }}>
            {/* Theme toggle */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={onToggleTheme}
              className="cursor-target"
              aria-label="Toggle theme"
              style={{
                width: 36, height: 36,
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: accentBg,
                border: `1px solid ${accentBorder}`,
                color: accentColor,
                cursor: 'pointer',
                fontSize: '1rem',
                flexShrink: 0,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={isDark ? 'sun' : 'moon'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  {isDark ? <HiSun /> : <HiMoon />}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            {/* Hamburger */}
            {isMobile && (
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileOpen(prev => !prev)}
                aria-label="Toggle menu"
                style={{
                  width: 36, height: 36,
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)',
                  border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}`,
                  color: isDark ? '#f1f5f9' : '#0f172a',
                  cursor: 'pointer',
                  fontSize: '1.15rem',
                  flexShrink: 0,
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={mobileOpen ? 'close' : 'open'}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    {mobileOpen ? <HiX /> : <HiMenuAlt3 />}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && isMobile && (
          <>
            {/* Overlay gelap di belakang menu */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                top: '64px',
                background: 'rgba(0,0,0,0.4)',
                zIndex: -1,
              }}
            />

            {/* Menu panel */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: isDark ? 'rgba(3,7,18,0.98)' : 'rgba(255,255,255,0.98)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)'}`,
                borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)'}`,
              }}
            >
              <div style={{
                padding: '0.5rem 1.25rem 0.75rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.1rem',
              }}>
                {navItems.map((item, i) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ x: -12, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.04, duration: 0.2 }}
                      onClick={() => handleNavClick(item.href)}
                      style={{
                        padding: '0.75rem 0.85rem',
                        textAlign: 'left',
                        fontFamily: "'Fira Code', 'Cascadia Code', 'Consolas', monospace",
                        fontSize: '0.95rem',
                        fontWeight: isActive ? 700 : 400,
                        background: 'transparent',
                        color: isActive ? accentColor : isDark ? '#64748b' : '#94a3b8',
                        border: 'none',
                        cursor: 'pointer',
                        width: '100%',
                        transition: 'color 0.15s ease',
                      }}
                    >
                      {item.label}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;