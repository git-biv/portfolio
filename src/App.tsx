import { useTheme } from './hooks/useTheme';
import NetworkBackground from './components/Shared/NetworkBackground';
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Contact from './components/Contact/Contact';
import TargetCursor from './components/Shared/TargetCursor';

function App() {
  const { isDark, toggleTheme } = useTheme();

  const solidBg = isDark ? '#0a0f1a' : '#f1f5f9';

  return (
    <div style={{
      minHeight: '100vh',
      color: isDark ? '#f1f5f9' : '#0f172a',
    }}>
      <TargetCursor
        spinDuration={4.3}
        hideDefaultCursor={true}
        parallaxOn={true}
        hoverDuration={0.18}
        isDark={isDark}
      />

      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main>
        {/* HOME — ada network background */}
        <div style={{ position: 'relative' }}>
          <NetworkBackground isDark={isDark} />
          <Home isDark={isDark} />
        </div>

        {/* ABOUT — warna polos, jadi sekat */}
        <div style={{
          position: 'relative',
          background: solidBg,
          zIndex: 10,
        }}>
          <About isDark={isDark} />
        </div>

        {/* SKILLS — ada network background */}
        <div style={{ position: 'relative' }}>
          <NetworkBackground isDark={isDark} />
          <Skills isDark={isDark} />
        </div>

        {/* CONTACT — warna polos, jadi sekat */}
        <div style={{
          position: 'relative',
          background: solidBg,
          zIndex: 10,
        }}>
          <Contact isDark={isDark} />
        </div>
      </main>
    </div>
  );
}

export default App;