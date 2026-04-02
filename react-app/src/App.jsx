import { useState, useCallback, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import TopBar from './components/TopBar';
import Dashboard from './screens/Dashboard';
import Local from './screens/Local';
import Forecast from './screens/Forecast';
import Health from './screens/Health';
import Cities from './screens/Cities';
import Landing from './pages/Landing';

const screens = {
  dashboard: Dashboard,
  local: Local,
  forecast: Forecast,
  health: Health,
  cities: Cities,
};

/* Floating particles for cinematic depth */
function BackgroundParticles() {
  const particles = useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: 1 + Math.random() * 2,
      duration: 12 + Math.random() * 20,
      delay: Math.random() * 15,
      opacity: 0.15 + Math.random() * 0.25,
    })), []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            bottom: '-10px',
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            '--duration': `${p.duration}s`,
            '--delay': `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function DashboardApp() {
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [direction, setDirection] = useState(0);

  const screenOrder = ['dashboard', 'local', 'forecast', 'health', 'cities'];

  const handleScreenChange = useCallback((screen) => {
    const currentIdx = screenOrder.indexOf(activeScreen);
    const nextIdx = screenOrder.indexOf(screen);
    setDirection(nextIdx > currentIdx ? 1 : -1);
    setActiveScreen(screen);
  }, [activeScreen]);

  const ActiveComponent = screens[activeScreen];

  return (
    <div className="min-h-screen bg-deep relative">
      {/* === CINEMATIC BACKGROUND SYSTEM === */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-grid-animated" />

      <motion.div className="fixed pointer-events-none z-0"
        style={{ top: '-15%', left: '-20%', width: '65%', height: '65%',
          background: 'radial-gradient(ellipse, rgba(0,207,255,0.05) 0%, transparent 65%)',
        }}
        animate={{ x: [0, 30, -20, 0], y: [0, -20, 15, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div className="fixed pointer-events-none z-0"
        style={{ bottom: '-20%', right: '-15%', width: '55%', height: '55%',
          background: 'radial-gradient(ellipse, rgba(255,82,82,0.04) 0%, transparent 60%)',
        }}
        animate={{ x: [0, -25, 15, 0], y: [0, 20, -15, 0], scale: [1, 0.95, 1.1, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div className="fixed pointer-events-none z-0"
        style={{ top: '15%', left: '25%', width: '50%', height: '40%',
          background: 'radial-gradient(ellipse, rgba(255,145,0,0.025) 0%, transparent 55%)',
        }}
        animate={{ opacity: [0.5, 1, 0.5], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <BackgroundParticles />

      <TopBar />

      <main className="relative z-[1] pt-[62px] pb-[88px] px-[18px] max-w-[480px] mx-auto min-h-screen">
        <AnimatePresence mode="wait" custom={direction}>
          <ActiveComponent key={activeScreen} direction={direction} />
        </AnimatePresence>
      </main>

      <Navbar active={activeScreen} onChange={handleScreenChange} />
    </div>
  );
}

export default function App() {
  const [mode, setMode] = useState('landing');

  if (mode === 'landing') {
    return <Landing onEnterDashboard={() => setMode('dashboard')} />;
  }

  return <DashboardApp />;
}
