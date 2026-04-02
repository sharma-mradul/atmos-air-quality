import { useRef, useState, useEffect, useMemo, useCallback } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import {
  ArrowRight, MapPin, Heart, TrendingUp, ChevronDown,
  Shield, BarChart3, Zap, Wind, Globe, Activity,
} from 'lucide-react';

/* ═══════════════════════════════════════════════════
   CURSOR GLOW — DUAL RING SYSTEM
   ═══════════════════════════════════════════════════ */
function CursorGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  /* Outer glow — slow, large, diffuse */
  const ox = useSpring(x, { stiffness: 60, damping: 20 });
  const oy = useSpring(y, { stiffness: 60, damping: 20 });
  /* Inner accent — fast, sharp */
  const ix = useSpring(x, { stiffness: 300, damping: 28 });
  const iy = useSpring(y, { stiffness: 300, damping: 28 });

  useEffect(() => {
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, [x, y]);

  return (
    <>
      {/* Outer ambient halo */}
      <motion.div
        className="fixed pointer-events-none z-[98] mix-blend-screen"
        style={{
          x: ox, y: oy,
          width: 600, height: 600,
          marginLeft: -300, marginTop: -300,
          background: 'radial-gradient(circle, rgba(0,207,255,0.028) 0%, rgba(0,207,255,0.01) 40%, transparent 65%)',
          borderRadius: '50%',
        }}
      />
      {/* Inner sharp glow */}
      <motion.div
        className="fixed pointer-events-none z-[99] mix-blend-screen"
        style={{
          x: ix, y: iy,
          width: 180, height: 180,
          marginLeft: -90, marginTop: -90,
          background: 'radial-gradient(circle, rgba(0,207,255,0.07) 0%, rgba(0,230,118,0.03) 50%, transparent 70%)',
          borderRadius: '50%',
        }}
      />
    </>
  );
}

/* Mouse-tracking tilt hook */
function useTilt(ref, amount = 8) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRX = useSpring(rotateX, { stiffness: 200, damping: 25 });
  const springRY = useSpring(rotateY, { stiffness: 200, damping: 25 });

  const onMove = useCallback((e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    rotateY.set(((e.clientX - cx) / (rect.width / 2)) * amount);
    rotateX.set(((cy - e.clientY) / (rect.height / 2)) * amount);
  }, [ref, amount, rotateX, rotateY]);

  const onLeave = useCallback(() => {
    rotateX.set(0); rotateY.set(0);
  }, [rotateX, rotateY]);

  return { springRX, springRY, onMove, onLeave };
}

/* ═══════════════════════════════════════════════════
   CONSTANTS
   ═══════════════════════════════════════════════════ */
const NAV_LINKS = [
  { label: 'FEATURES', href: '#features' },
  { label: 'TECHNOLOGY', href: '#technology' },
  { label: 'IMPACT', href: '#impact' },
  { label: 'ABOUT', href: '#about' },
];

const IMPACT_CARDS = [
  { level: 'Moderate', range: 'AQI 51 – 100', cigs: 0.8, color: '#FFEA00', bg: 'rgba(255,234,0,0.04)',
    desc: 'Subtle inflammatory response. Comparable to secondhand exposure in a well-ventilated space.' },
  { level: 'Hazardous', range: 'AQI 201 – 300', cigs: 5.2, color: '#FF5252', bg: 'rgba(255,82,82,0.04)',
    desc: 'Significant cardiovascular strain. Equivalent to chain-smoking in a confined space.' },
  { level: 'Extreme', range: 'AQI 300+', cigs: 12.5, color: '#D50000', bg: 'rgba(213,0,0,0.05)',
    desc: 'Systemic toxicity risk. Atmospheric conditions mirror prolonged wildfire exposure.' },
];

const CAPABILITIES = [
  { icon: MapPin, title: 'Hyperlocal Intelligence',
    desc: 'Precision AQI mapping at street-level using IoT sensor mesh and AI interpolation.',
    link: 'LEARN MORE' },
  { icon: Heart, title: 'Health Advisory Engine',
    desc: 'AI-driven recommendations based on your activity level and cardiopulmonary profile.',
    link: 'LEARN MORE' },
  { icon: TrendingUp, title: '9-Day Forecast',
    desc: 'Predictive atmospheric modeling using satellite orbital data and industrial emission cycles.',
    link: 'VIEW FORECAST' },
];

const CHART_DATA = [12, 18, 15, 22, 28, 35, 42, 38, 55, 62, 48, 72, 85, 78, 65, 88, 95, 82, 110, 105, 98, 115, 127, 118, 135, 142, 130, 155, 148, 168];

const STATS = [
  { value: '14,250', label: 'Active Sensors' },
  { value: '127', label: 'Cities Covered' },
  { value: '99.7%', label: 'Uptime SLA' },
  { value: '<2min', label: 'Update Interval' },
];

/* ═══════════════════════════════════════════════════
   UTILITY: Animated Counter
   ═══════════════════════════════════════════════════ */
function AnimatedCounter({ value, duration = 2, delay = 0, decimals = 0 }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const animRef = useRef(null);

  useEffect(() => {
    if (!isInView) return;
    const easeOut = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
    const start = performance.now();
    const timer = setTimeout(() => {
      function step(ts) {
        const p = Math.min((ts - start) / (duration * 1000), 1);
        setDisplay(+(easeOut(p) * value).toFixed(decimals));
        if (p < 1) animRef.current = requestAnimationFrame(step);
      }
      animRef.current = requestAnimationFrame(step);
    }, delay * 1000);
    return () => { clearTimeout(timer); if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, [isInView, value, duration, delay, decimals]);

  return <span ref={ref} className="counter-transition">{display}</span>;
}

/* ═══════════════════════════════════════════════════
   MAGNETIC BUTTON HOOK
   ═══════════════════════════════════════════════════ */
function useMagnetic(strength = 0.3) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18 });
  const sy = useSpring(y, { stiffness: 200, damping: 18 });

  const onMove = useCallback((e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  }, [x, y, strength]);

  const onLeave = useCallback(() => { x.set(0); y.set(0); }, [x, y]);
  return { ref, sx, sy, onMove, onLeave };
}

/* ═══════════════════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════════════════ */
function LandingNav({ onEnter }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-heavy border-b border-white/[0.04] shadow-[0_4px_30px_rgba(0,0,0,0.3)]' : ''}`}
      initial={{ y: -80 }} animate={{ y: 0 }}
      transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-[1400px] mx-auto px-8 lg:px-12 h-[72px] flex items-center justify-between">
        <motion.div className="flex items-center gap-2.5" whileHover={{ scale: 1.02 }}>
          <span className="text-xl font-black tracking-[6px] text-text-primary">ATMOS</span>
          <span className="w-2 h-2 rounded-full bg-accent-green shadow-[0_0_10px_rgba(0,230,118,0.6)]" />
        </motion.div>

        <div className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link, i) => (
            <motion.a key={link.label} href={link.href}
              className="text-[11px] tracking-[3px] font-bold text-text-dim hover:text-accent-cyan transition-colors duration-300 relative group"
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent-cyan transition-all duration-300 group-hover:w-full shadow-[0_0_6px_rgba(0,207,255,0.4)]" />
            </motion.a>
          ))}
        </div>

        <MagneticNavBtn onClick={onEnter} />
      </div>
    </motion.nav>
  );
}

/* Magnetic nav button */
function MagneticNavBtn({ onClick }) {
  const { ref, sx, sy, onMove, onLeave } = useMagnetic(0.25);
  return (
    <motion.button ref={ref} onClick={onClick}
      className="relative overflow-hidden px-7 py-2.5 rounded-[10px] text-[10px] tracking-[2.5px] font-bold text-deep bg-gradient-to-r from-accent-cyan to-accent-green cursor-pointer group"
      style={{ x: sx, y: sy, boxShadow: '0 0 20px rgba(0,207,255,0.2)' }}
      onMouseMove={onMove} onMouseLeave={onLeave}
      whileHover={{ scale: 1.06, boxShadow: '0 0 50px rgba(0,207,255,0.4), 0 0 100px rgba(0,207,255,0.15)' }}
      whileTap={{ scale: 0.94 }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
    >
      <span className="relative z-10">CHECK YOUR AIR</span>
      <span className="absolute inset-0 bg-white/20 scale-x-0 origin-left transition-transform duration-400 group-hover:scale-x-100" />
    </motion.button>
  );
}

/* ═══════════════════════════════════════════════════
   HERO SECTION — Cinematic Motion
   ═══════════════════════════════════════════════════ */
/* Word-by-word stagger helper */
function WordStagger({ text, gradient, baseDelay, className = '' }) {
  const words = text.split(' ');
  return (
    <span className={`inline ${gradient ? 'gradient-text-animated' : ''} ${className}`}>
      {words.map((word, i) => (
        <motion.span key={i}
          className="inline-block mr-[0.25em]"
          initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: baseDelay + i * 0.08, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >{word}</motion.span>
      ))}
    </span>
  );
}

const HERO_LINES = [
  { text: "You're breathing", gradient: false, delay: 0.25 },
  { text: 'more than', gradient: true, delay: 0.55 },
  { text: 'just air.', gradient: true, delay: 0.75 },
];

/* Hero magnetic CTA button */
function HeroMagneticBtn({ onClick }) {
  const { ref, sx, sy, onMove, onLeave } = useMagnetic(0.2);
  return (
    <motion.button ref={ref} onClick={onClick}
      className="relative overflow-hidden inline-flex items-center gap-3 px-8 py-4 rounded-[14px] text-[11px] tracking-[2.5px] font-bold text-deep bg-gradient-to-r from-accent-cyan to-accent-green group cursor-pointer"
      style={{ x: sx, y: sy, boxShadow: '0 0 30px rgba(0,207,255,0.25), 0 4px 20px rgba(0,0,0,0.3)' }}
      onMouseMove={onMove} onMouseLeave={onLeave}
      whileHover={{ scale: 1.06, boxShadow: '0 0 70px rgba(0,207,255,0.45), 0 8px 40px rgba(0,0,0,0.4)' }}
      whileTap={{ scale: 0.94 }}
    >
      <span className="relative z-10">CHECK YOUR AIR</span>
      <ArrowRight size={14} className="relative z-10 transition-transform duration-300 group-hover:translate-x-2" />
      <span className="absolute inset-0 bg-white/15 scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
    </motion.button>
  );
}

/* ═══════════════════════════════════════════════════
   ATMOSPHERIC EARTH CORE
   ═══════════════════════════════════════════════════ */
function AtmosphericCore() {
  const [win, setWin] = useState({ w: 1000, h: 800 });
  useEffect(() => {
    setWin({ w: window.innerWidth, h: window.innerHeight });
  }, []);

  const x = useMotionValue(win.w / 2);
  const y = useMotionValue(win.h / 2);

  const rotateX = useSpring(useTransform(y, [0, win.h], [12, -12]), { stiffness: 30, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, win.w], [-15, 15]), { stiffness: 30, damping: 20 });
  
  // Earth light direction shift based on mouse proximity
  const lightX = useSpring(useTransform(x, [0, win.w], ['-30%', '30%']), { stiffness: 40, damping: 30 });
  const lightY = useSpring(useTransform(y, [0, win.h], ['-30%', '30%']), { stiffness: 40, damping: 30 });

  useEffect(() => {
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, [x, y]);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 flex items-center lg:justify-end justify-center overflow-hidden lg:pl-[30%] lg:pt-[5%] pt-[20%] mix-blend-screen opacity-90">
      
      {/* Subtle Star Field */}
      <div className="absolute inset-0 z-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div key={i} className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 0.5, height: Math.random() * 2 + 0.5,
              left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.4
            }}
            animate={{ opacity: [0.05, 0.5, 0.05] }}
            transition={{ duration: 3 + Math.random() * 6, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <motion.div 
        className="relative flex items-center justify-center transform-gpu z-10"
        style={{ width: '800px', height: '800px', rotateX, rotateY, transformStyle: 'preserve-3d' }}
      >
        {/* Deep ambient background glow behind Earth */}
        <motion.div 
          className="absolute inset-[10%] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,207,255,0.15) 0%, rgba(0,230,118,0.06) 45%, transparent 75%)', filter: 'blur(70px)' }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* ░░ EARTH SPHERE ░░ */}
        <div className="absolute inset-[24%] rounded-full overflow-hidden"
          style={{ 
            background: 'radial-gradient(circle at 35% 35%, #0d2747 0%, #051326 60%, #01040a 100%)',
            boxShadow: 'inset -30px -30px 80px rgba(0,0,0,0.9), inset 15px 15px 50px rgba(0,207,255,0.3), 0 0 50px rgba(0,207,255,0.2)'
          }}
        >
          {/* Internal Energy Layers (blur + rotation) */}
          <motion.div className="absolute inset-[-30%] mix-blend-screen opacity-40"
            style={{ background: 'conic-gradient(from 0deg at 50% 50%, transparent 0%, rgba(0,230,118,0.2) 30%, transparent 50%, rgba(0,207,255,0.25) 80%, transparent 100%)', filter: 'blur(20px)' }}
            animate={{ rotate: 360 }} transition={{ duration: 35, repeat: Infinity, ease: "linear" }} />
          
          <motion.div className="absolute inset-[-20%] mix-blend-screen opacity-30"
            style={{ background: 'conic-gradient(from 180deg at 50% 50%, transparent 0%, rgba(255,234,0,0.15) 20%, transparent 60%, rgba(255,82,82,0.15) 80%, transparent 100%)', filter: 'blur(30px)' }}
            animate={{ rotate: -360 }} transition={{ duration: 45, repeat: Infinity, ease: "linear" }} />

          {/* Abstract Continents / Landmass flow */}
          <motion.div className="absolute top-[10%] left-[10%] w-[50%] h-[40%] bg-accent-green/30 blur-[30px] rounded-[40%] mix-blend-screen" 
            animate={{ scale: [1, 1.1, 1], x: [0, -10, 0] }} transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }} />
          <motion.div className="absolute bottom-[15%] right-[20%] w-[60%] h-[50%] bg-accent-cyan/25 blur-[40px] rounded-[45%] mix-blend-screen"
            animate={{ scale: [1, 1.15, 1], x: [0, 15, 0] }} transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }} />
            
          {/* Pollution Zones (Red/Orange hot spots) */}
          <motion.div className="absolute top-[30%] right-[20%] w-[15%] h-[15%] bg-accent-red/60 blur-[25px] rounded-full mix-blend-screen"
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.9, 0.3] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.div className="absolute bottom-[25%] left-[30%] w-[20%] h-[18%] bg-[#FFEA00]/40 blur-[30px] rounded-full mix-blend-screen"
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.7, 0.2] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }} />
          <motion.div className="absolute top-[50%] right-[35%] w-[12%] h-[12%] bg-[#FF9100]/50 blur-[20px] rounded-full mix-blend-screen"
            animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0.8, 0.4] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2.5 }} />

          {/* Dynamic Light shifting based on cursor */}
          <motion.div className="absolute inset-[0%] pointer-events-none mix-blend-overlay opacity-60 rounded-full blur-[30px] w-full h-full scale-[1.5]"
            style={{ background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.45) 0%, transparent 60%)', left: lightX, top: lightY }}
          />
        </div>

        {/* Foreground Atmosphere Edge Glow & Halo */}
        <motion.div className="absolute inset-[24%] rounded-full pointer-events-none mix-blend-screen border-[1px] border-accent-cyan/20"
          style={{ boxShadow: 'inset 0 0 40px rgba(0,207,255,0.4), 0 0 25px rgba(0,230,118,0.2)' }}
        />
        <motion.div className="absolute inset-[22.5%] rounded-full pointer-events-none mix-blend-screen opacity-50"
          style={{ boxShadow: '0 0 50px rgba(0,207,255,0.2)' }}
          animate={{ scale: [1, 1.05, 1], opacity: [0.4, 0.7, 0.4] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* ░░ ATMOSPHERIC FLOW (Multiple Wave-like air currents) ░░ */}
        <motion.div className="absolute left-[-30%] right-[-30%] h-[200px] top-[40%] border-t-[2px] border-b-[1px] border-accent-cyan/30 rounded-[100%]"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(76deg) rotateY(-10deg)', filter: 'blur(4px)' }}
          animate={{ scale: [1, 1.05, 1], rotateZ: [0, 8, 0], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div className="absolute left-[-40%] right-[-40%] h-[260px] top-[42%] border-t-[3px] border-accent-green/25 rounded-[100%]"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(82deg) rotateZ(15deg)', filter: 'blur(8px)' }}
          animate={{ scale: [1, 1.08, 1], rotateZ: [15, 5, 15], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div className="absolute left-[-20%] right-[-20%] h-[160px] top-[32%] border-b-[2px] border-[#FFEA00]/20 rounded-[100%]"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(70deg) rotateY(20deg)', filter: 'blur(3px)' }}
          animate={{ scale: [1, 1.03, 1], rotateZ: [0, -10, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div className="absolute left-[-50%] right-[-50%] h-[300px] top-[45%] border-t-[1px] border-[#00CFFF]/15 rounded-[100%]"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(85deg) rotateY(-25deg)', filter: 'blur(12px)' }}
          animate={{ scale: [1, 1.1, 1], rotateZ: [-5, 10, -5], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* ░░ ORBIT RINGS & PARTICLES ░░ */}
        <motion.div className="absolute inset-[15%] rounded-full border-[1px] border-accent-cyan/20"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(65deg) rotateY(15deg)' }}
          animate={{ rotateZ: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-[0%] left-[50%] w-2 h-2 bg-white rounded-full shadow-[0_0_12px_rgba(255,255,255,1)]" />
          <div className="absolute bottom-[10%] right-[20%] w-1.5 h-1.5 bg-accent-cyan rounded-full shadow-[0_0_10px_rgba(0,207,255,1)]" />
        </motion.div>
        
        <motion.div className="absolute inset-[8%] rounded-full border-[0.5px] border-accent-green/30"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(78deg) rotateY(-20deg)' }}
          animate={{ rotateZ: -360 }} transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-[50%] left-[0%] w-2.5 h-2.5 bg-[#00E676] rounded-full shadow-[0_0_15px_rgba(0,230,118,1)]" style={{ filter: 'blur(1px)' }} />
          <div className="absolute bottom-[20%] right-[10%] w-1 h-1 bg-[#FFEA00] rounded-full shadow-[0_0_8px_rgba(255,234,0,1)]" />
        </motion.div>
        
        <motion.div className="absolute inset-[0%] rounded-full border-[0.5px] border-white/5"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(55deg) rotateY(40deg)' }}
          animate={{ rotateZ: 360 }} transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute bottom-[0%] left-[50%] w-2 h-2 bg-accent-cyan rounded-full shadow-[0_0_15px_rgba(0,207,255,1)]" style={{ filter: 'blur(0.5px)' }} />
          <div className="absolute top-[20%] right-[30%] w-1.5 h-1.5 bg-accent-red rounded-full shadow-[0_0_10px_rgba(255,82,82,1)]" />
        </motion.div>

        {/* Free Floating Drifting Particles */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div key={i} className="absolute inset-0"
            style={{ 
              transformStyle: 'preserve-3d', 
              transform: `rotateX(${i % 2 === 0 ? 60 + i : -65 - i}deg) rotateY(${i % 3 === 0 ? 30 : -20}deg) rotateZ(${i * 24}deg)` 
            }}
            animate={{ rotateZ: [i * 24, i * 24 + 360] }}
            transition={{ duration: 25 + (i % 5) * 6, repeat: Infinity, ease: "linear" }}
          >
            <div className={`absolute top-[${10 + (i % 10)}%] left-[50%] rounded-full ${i % 4 === 0 ? 'bg-accent-green shadow-[0_0_10px_rgba(0,230,118,0.8)]' : 'bg-accent-cyan shadow-[0_0_8px_rgba(0,207,255,0.5)]'}`}
                 style={{ width: i % 3 === 0 ? '4px' : '2px', height: i % 3 === 0 ? '4px' : '2px', filter: 'blur(0.5px)', opacity: 0.5 + (i % 4) * 0.1 }} />
          </motion.div>
        ))}

      </motion.div>
    </div>
  );
}

function HeroSection({ scrollY, onEnter }) {
  const textY = useTransform(scrollY, [0, 800], [0, -120]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-[72px]">
      <AtmosphericCore />

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 lg:px-12 w-full flex items-center">
        {/* LEFT — Cinematic minimal headline */}
        <motion.div style={{ y: textY, opacity }} className="max-w-3xl">
          <h1 className="text-[52px] sm:text-[64px] lg:text-[84px] xl:text-[96px] font-black leading-[1.05] -tracking-[3px] mb-8">
            {HERO_LINES.map((line, i) => (
              <span key={i} className="block">
                <WordStagger text={line.text} gradient={line.gradient} baseDelay={line.delay} />
              </span>
            ))}
          </h1>

          <motion.p
            className="text-lg lg:text-2xl text-text-secondary leading-[1.6] max-w-[560px] mb-12"
            initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.95, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            We translate air quality into real human impact. Precision atmospheric intelligence for a healthier life.
          </motion.p>

          <motion.div className="flex items-center gap-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
          >
            <HeroMagneticBtn onClick={onEnter} />
            <motion.span className="text-[11px] tracking-[2px] text-text-dim font-medium uppercase"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
            >FREE FOREVER</motion.span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 0.8 }}
      >
        <span className="text-[9px] tracking-[4px] text-text-dim font-bold">SCROLL</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={18} className="text-text-dim" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   CIGARETTE MORPH SECTION (SIGNATURE MOMENT)
   ═══════════════════════════════════════════════════ */
function CigaretteSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [phase, setPhase] = useState(0); // 0: AQI, 1: morphing, 2: cigarettes

  useEffect(() => {
    if (!isInView) return;
    const t1 = setTimeout(() => setPhase(1), 1200);
    const t2 = setTimeout(() => setPhase(2), 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [isInView]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center py-24 overflow-hidden" id="impact">
      {/* Animated ambient pulse */}
      <motion.div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(255,82,82,0.03) 0%, transparent 55%)' }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-[1400px] mx-auto px-8 lg:px-12 w-full">
        {/* Label */}
        <motion.div className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8 }}
        >
          <motion.span className="text-[9px] tracking-[5px] text-text-dim font-bold"
            initial={{ letterSpacing: '10px' }} whileInView={{ letterSpacing: '5px' }}
            viewport={{ once: true }} transition={{ duration: 1 }}
          >EQUIVALENCE PROTOCOL</motion.span>
        </motion.div>

        {/* The Morph */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">
          {/* Left — Title */}
          <motion.div className="text-center lg:text-left max-w-[480px]"
            initial={{ opacity: 0, x: -50, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-[42px] lg:text-[56px] font-black leading-[1.08] -tracking-[2px] mb-5">
              The Cigarette<br />Equivalence.
            </h2>
            <motion.p className="text-text-secondary text-base leading-[1.8]"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.7 }}
            >
              Raw AQI data is an abstraction. We translate atmospheric particulate matter into the most
              recognizable health-risk metric known to humans: cigarette consumption.
            </motion.p>
          </motion.div>

          {/* Right — The Number Morph */}
          <div className="relative w-[300px] h-[200px] flex items-center justify-center">
            {/* Shockwave ring on morph */}
            <AnimatePresence>
              {phase === 2 && (
                <>
                  <motion.div className="absolute inset-[-40px] rounded-full border border-accent-red/30 pointer-events-none"
                    initial={{ scale: 0.5, opacity: 1 }} animate={{ scale: 2.8, opacity: 0 }}
                    exit={{ opacity: 0 }} transition={{ duration: 1.2, ease: 'easeOut' }}
                  />
                  <motion.div className="absolute inset-[-40px] rounded-full border border-accent-red/15 pointer-events-none"
                    initial={{ scale: 0.5, opacity: 0.8 }} animate={{ scale: 4, opacity: 0 }}
                    exit={{ opacity: 0 }} transition={{ duration: 2, ease: 'easeOut', delay: 0.2 }}
                  />
                  <motion.div className="absolute inset-[-40px] pointer-events-none rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(255,82,82,0.15) 0%, transparent 65%)' }}
                    initial={{ scale: 0.5, opacity: 1 }} animate={{ scale: 2, opacity: 0 }}
                    exit={{ opacity: 0 }} transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </>
              )}
            </AnimatePresence>
            <AnimatePresence mode="wait">
              {phase < 2 ? (
                <motion.div key="aqi" className="text-center"
                  initial={{ opacity: 0, scale: 0.7, filter: 'blur(12px)' }}
                  animate={{ opacity: phase === 1 ? 0.3 : 1, scale: phase === 1 ? 1.2 : 1, filter: phase === 1 ? 'blur(4px)' : 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 1.5, filter: 'blur(20px)', rotateX: 15 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="text-[120px] font-black -tracking-[6px] text-text-primary leading-none"
                    style={{ textShadow: '0 0 80px rgba(255,82,82,0.2)' }}
                  >168</span>
                  <div className="text-[10px] tracking-[4px] text-text-dim font-bold mt-2">AQI INDEX</div>
                </motion.div>
              ) : (
                <motion.div key="cigs" className="text-center"
                  initial={{ opacity: 0, scale: 0.5, filter: 'blur(20px)', rotateX: -15 }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', rotateX: 0 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-baseline justify-center gap-2">
                    <motion.span className="text-[10px] tracking-[2px] text-text-dim font-bold"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                    >≈</motion.span>
                    <motion.span className="text-[120px] font-black -tracking-[6px] text-accent-red leading-none"
                      style={{ textShadow: '0 0 80px rgba(255,82,82,0.4), 0 0 160px rgba(255,82,82,0.15)' }}
                      animate={{
                        textShadow: ['0 0 60px rgba(255,82,82,0.3)', '0 0 120px rgba(255,82,82,0.6)', '0 0 60px rgba(255,82,82,0.3)'],
                      }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    >3</motion.span>
                  </div>
                  <motion.div className="text-[14px] tracking-[6px] text-accent-red/70 font-bold mt-1"
                    initial={{ opacity: 0, y: 15, letterSpacing: '12px' }}
                    animate={{ opacity: 1, y: 0, letterSpacing: '6px' }}
                    transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >CIGARETTES / DAY</motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   IMPACT SCALE CARDS
   ═══════════════════════════════════════════════════ */
function ImpactSection() {
  return (
    <section className="py-24 lg:py-32 relative">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-12">
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {IMPACT_CARDS.map((card, i) => (
            <motion.div key={card.level}
              className="relative rounded-[24px] p-7 lg:p-9 border border-white/[0.04] overflow-hidden group cursor-pointer"
              style={{
                background: `linear-gradient(165deg, ${card.bg} 0%, rgba(4,11,22,0.95) 100%)`,
                boxShadow: '0 4px 30px rgba(0,0,0,0.3)',
              }}
              initial={{ opacity: 0, y: 50, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }} transition={{ delay: i * 0.18, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{
                y: -10, scale: 1.03,
                boxShadow: `0 24px 60px rgba(0,0,0,0.45), 0 0 50px ${card.color}10`,
                borderColor: `${card.color}25`,
                transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
              }}
            >
              {/* Top accent */}
              <motion.div className="absolute top-0 left-0 right-0 h-[1px] opacity-50 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${card.color}40, transparent)` }}
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.18 + 0.3, duration: 0.6 }}
              />

              <motion.div className="flex items-center justify-between mb-1"
                initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.18 + 0.2, duration: 0.5 }}
              >
                <h3 className="text-[22px] font-bold" style={{ color: card.color }}>{card.level}</h3>
                <span className="text-[9px] tracking-[2px] text-text-dim font-bold px-2.5 py-1 rounded-md border border-white/[0.04]">
                  {card.range}
                </span>
              </motion.div>

              {/* Cigarette number — dramatic entrance */}
              <motion.div className="my-6 flex items-baseline gap-2"
                initial={{ opacity: 0, scale: 0.8, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true }} transition={{ delay: i * 0.18 + 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="text-[56px] lg:text-[64px] font-black -tracking-[3px] text-text-primary leading-none">
                  {card.cigs}
                </span>
                <motion.span className="text-sm text-text-dim font-bold tracking-[1px]"
                  initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.18 + 0.55 }}
                >CIGS</motion.span>
              </motion.div>

              <motion.p className="text-[13px] text-text-secondary leading-[1.7]"
                initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.18 + 0.5, duration: 0.5 }}
              >{card.desc}</motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   CAPABILITIES SECTION
   ═══════════════════════════════════════════════════ */
function CapabilitiesSection() {
  return (
    <section className="py-24 lg:py-32 relative" id="features">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-12">
        <motion.div className="text-center mb-16"
          initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span className="text-[9px] tracking-[5px] text-text-dim font-bold block mb-4"
            initial={{ letterSpacing: '10px' }} whileInView={{ letterSpacing: '5px' }}
            viewport={{ once: true }} transition={{ duration: 1 }}
          >CAPABILITIES</motion.span>
          <h2 className="text-[36px] lg:text-[48px] font-black -tracking-[2px]">
            Intelligence at every layer.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {CAPABILITIES.map((cap, i) => {
            const Icon = cap.icon;
            return (
              <motion.div key={cap.title}
                className="relative rounded-[24px] p-8 lg:p-10 border border-white/[0.04] overflow-hidden group cursor-pointer"
                style={{
                  background: 'linear-gradient(165deg, rgba(12,29,51,0.6) 0%, rgba(4,11,22,0.9) 100%)',
                  boxShadow: '0 4px 30px rgba(0,0,0,0.25)',
                }}
                initial={{ opacity: 0, y: 50, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true }} transition={{ delay: i * 0.18, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{
                  y: -10, scale: 1.03,
                  boxShadow: '0 24px 60px rgba(0,0,0,0.45), 0 0 50px rgba(0,207,255,0.08)',
                  borderColor: 'rgba(0,207,255,0.15)',
                  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                }}
              >
                <motion.div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent-cyan/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.18 + 0.3, duration: 0.6 }}
                />

                <motion.div className="w-12 h-12 rounded-[14px] bg-accent-cyan/[0.06] border border-accent-cyan/10 flex items-center justify-center mb-6 group-hover:bg-accent-cyan/[0.1] group-hover:shadow-[0_0_25px_rgba(0,207,255,0.12)] transition-all duration-500"
                  initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.18 + 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Icon size={22} className="text-accent-cyan transition-transform duration-500 group-hover:scale-110" strokeWidth={1.5} />
                </motion.div>

                <motion.h3 className="text-[20px] font-bold mb-3 -tracking-[0.5px]"
                  initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.18 + 0.3, duration: 0.5 }}
                >{cap.title}</motion.h3>
                <motion.p className="text-[13px] text-text-secondary leading-[1.7] mb-6"
                  initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.18 + 0.4, duration: 0.5 }}
                >{cap.desc}</motion.p>

                <motion.div className="flex items-center gap-2 text-[10px] tracking-[2px] font-bold text-accent-cyan/60 group-hover:text-accent-cyan transition-colors duration-300"
                  initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.18 + 0.5 }}
                >
                  {cap.link}
                  <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   DATA VISUALIZATION SECTION
   ═══════════════════════════════════════════════════ */
function DataSection() {
  /* Compute SVG path from data */
  const points = useMemo(() => CHART_DATA.map((val, i) => ({
    x: (i / (CHART_DATA.length - 1)) * 740 + 30,
    y: 210 - ((val - 10) / 170) * 180,
  })), []);

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPath = linePath + ` L${points[points.length - 1].x},220 L${points[0].x},220 Z`;

  return (
    <section className="py-24 lg:py-32 relative" id="technology">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-12">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-16 items-center">
          {/* Left — Info */}
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
          >
            <span className="text-[9px] tracking-[5px] text-text-dim font-bold block mb-4">SYSTEM ANALYTICS</span>
            <h2 className="text-[36px] lg:text-[48px] font-black -tracking-[2px] leading-[1.08] mb-6">
              Urban Flux<br />Visualization
            </h2>
            <p className="text-text-secondary leading-[1.7] mb-8 max-w-[420px]">
              Real-time telemetry streams from 14,250 nodes across the global atmospheric monitoring network.
              Tracking particulate flux, carbon saturation, and aerographic density.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat, i) => (
                <motion.div key={stat.label}
                  className="p-4 rounded-[14px] border border-white/[0.04] group/stat cursor-default hover:border-accent-cyan/10 transition-colors duration-500"
                  style={{ background: 'rgba(12,29,51,0.4)' }}
                  initial={{ opacity: 0, y: 25, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(0,0,0,0.3), 0 0 20px rgba(0,207,255,0.05)' }}
                >
                  <motion.div className="text-[22px] font-black text-accent-cyan -tracking-[0.5px] mb-0.5"
                    initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.12, duration: 0.4 }}
                  >{stat.value}</motion.div>
                  <motion.div className="text-[8px] tracking-[2px] text-text-dim font-bold"
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                    viewport={{ once: true }} transition={{ delay: 0.6 + i * 0.12, duration: 0.4 }}
                  >{stat.label}</motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Chart */}
          <motion.div
            className="relative rounded-[28px] border border-white/[0.04] overflow-hidden p-6 lg:p-8"
            style={{
              background: 'linear-gradient(170deg, rgba(12,29,51,0.7) 0%, rgba(4,11,22,0.95) 100%)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.35)',
            }}
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.3, duration: 0.8 }}
          >
            {/* Grid background */}
            <div className="absolute inset-0 bg-grid opacity-40" />

            {/* Scan line */}
            <motion.div className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent-cyan/15 to-transparent z-20 pointer-events-none"
              style={{ top: 0 }}
              animate={{ top: ['0%', '100%'] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />

            {/* Chart title */}
            <div className="relative z-10 flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Activity size={14} className="text-accent-cyan" />
                <span className="text-[9px] tracking-[3px] text-text-dim font-bold">PM2.5 CONCENTRATION — 30 DAY TREND</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[20px] font-black text-text-primary -tracking-[0.5px]">127</span>
                <span className="text-[9px] text-text-dim font-bold">AQI</span>
              </div>
            </div>

            {/* SVG Chart */}
            <svg viewBox="0 0 800 240" className="w-full relative z-10" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="chartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00CFFF" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#00CFFF" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00E676" />
                  <stop offset="50%" stopColor="#00CFFF" />
                  <stop offset="100%" stopColor="#FF5252" />
                </linearGradient>
                <filter id="lineGlow">
                  <feGaussianBlur stdDeviation="3" result="b" />
                  <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>

              {/* Horizontal grid lines */}
              {[40, 90, 140, 190].map(y => (
                <line key={y} x1="30" y1={y} x2="770" y2={y} stroke="rgba(0,207,255,0.04)" strokeWidth="0.5" strokeDasharray="4 4" />
              ))}

              {/* Area fill */}
              <motion.path d={areaPath} fill="url(#chartGrad)"
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                viewport={{ once: true }} transition={{ delay: 1.5, duration: 1 }}
              />

              {/* Glow line */}
              <motion.path d={linePath} fill="none" stroke="url(#lineGrad)" strokeWidth="2.5" filter="url(#lineGlow)"
                strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true }} transition={{ delay: 0.5, duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Sharp line */}
              <motion.path d={linePath} fill="none" stroke="url(#lineGrad)" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true }} transition={{ delay: 0.5, duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Moving dot that travels the line on draw */}
              <motion.circle r="5" fill="#00CFFF" filter="url(#lineGlow)"
                initial={{ offsetDistance: '0%', scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.3 }}
                style={{ offsetPath: `path('${linePath}')` }}
              />
              {/* End dot — pulsing */}
              <motion.circle cx={points[points.length - 1].x} cy={points[points.length - 1].y} r="5"
                fill="#FF5252" filter="url(#lineGlow)"
                initial={{ scale: 0 }} whileInView={{ scale: 1 }}
                viewport={{ once: true }} transition={{ delay: 3, duration: 0.4 }}
              >
                <animate attributeName="r" values="5;8;5" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
              </motion.circle>
              <motion.circle cx={points[points.length - 1].x} cy={points[points.length - 1].y} r="2"
                fill="white"
                initial={{ scale: 0 }} whileInView={{ scale: 1 }}
                viewport={{ once: true }} transition={{ delay: 3.1, duration: 0.3 }}
              />
            </svg>

            {/* Bottom labels */}
            <div className="flex justify-between mt-3 relative z-10">
              <span className="text-[8px] tracking-[1.5px] text-text-dim font-bold">DAY 1</span>
              <span className="text-[8px] tracking-[1.5px] text-text-dim font-bold">DAY 15</span>
              <span className="text-[8px] tracking-[1.5px] text-text-dim font-bold">DAY 30</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   FINAL CTA SECTION
   ═══════════════════════════════════════════════════ */
function CTASection({ onEnter }) {
  return (
    <section className="py-32 lg:py-40 relative overflow-hidden" id="about">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,207,255,0.04)_0%,transparent_50%)] pointer-events-none" />

      <motion.div className="max-w-[800px] mx-auto px-8 text-center relative z-10"
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.8 }}
      >
        <h2 className="text-[36px] lg:text-[56px] font-black -tracking-[2px] leading-[1.08] mb-6">
          The air you breathe<br />
          <span className="gradient-text-animated">deserves intelligence.</span>
        </h2>
        <p className="text-text-secondary text-lg leading-[1.7] mb-10 max-w-[540px] mx-auto">
          Join thousands of users who have transformed how they understand and respond to air quality.
        </p>

        <motion.button onClick={onEnter}
          className="relative overflow-hidden inline-flex items-center gap-3 px-10 py-5 rounded-[16px] text-[12px] tracking-[3px] font-bold text-deep bg-gradient-to-r from-accent-cyan to-accent-green group cursor-pointer"
          style={{ boxShadow: '0 0 40px rgba(0,207,255,0.25), 0 8px 30px rgba(0,0,0,0.4)' }}
          whileHover={{ scale: 1.04, boxShadow: '0 0 60px rgba(0,207,255,0.35), 0 12px 40px rgba(0,0,0,0.5)' }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="relative z-10">LAUNCH DASHBOARD</span>
          <ArrowRight size={16} className="relative z-10 transition-transform group-hover:translate-x-2" />
          <span className="absolute inset-0 bg-white/15 scale-x-0 origin-left transition-transform duration-600 group-hover:scale-x-100" />
        </motion.button>
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════ */
function LandingFooter() {
  return (
    <motion.footer className="border-t border-white/[0.03] py-10"
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
      viewport={{ once: true }} transition={{ duration: 0.8 }}
    >
      <div className="max-w-[1400px] mx-auto px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <motion.div className="flex items-center gap-2.5" whileHover={{ scale: 1.03 }}>
          <span className="text-sm font-black tracking-[5px] text-text-dim">ATMOS</span>
          <motion.span className="w-1.5 h-1.5 rounded-full bg-accent-green/50"
            animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
        <div className="flex items-center gap-8">
          {['Privacy', 'Terms', 'API Docs', 'Status'].map((link, i) => (
            <motion.a key={link} href="#"
              className="text-[10px] tracking-[1.5px] text-text-dim font-bold hover:text-accent-cyan transition-colors duration-300 relative group"
              initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              {link}
              <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-accent-cyan/40 transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </div>
        <motion.span className="text-[10px] tracking-[1.5px] text-text-dim font-medium"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.4 }}
        >© 2026 ATMOS INTELLIGENCE</motion.span>
      </div>
    </motion.footer>
  );
}

/* Magnetic CTA button */
function CTAMagneticBtn({ onClick }) {
  const { ref, sx, sy, onMove, onLeave } = useMagnetic(0.15);
  return (
    <motion.button ref={ref} onClick={onClick}
      className="relative overflow-hidden inline-flex items-center gap-3 px-10 py-5 rounded-[16px] text-[12px] tracking-[3px] font-bold text-deep bg-gradient-to-r from-accent-cyan to-accent-green group cursor-pointer"
      style={{ x: sx, y: sy, boxShadow: '0 0 40px rgba(0,207,255,0.25), 0 8px 30px rgba(0,0,0,0.4)' }}
      onMouseMove={onMove} onMouseLeave={onLeave}
      whileHover={{ scale: 1.06, boxShadow: '0 0 80px rgba(0,207,255,0.45), 0 16px 50px rgba(0,0,0,0.5)' }}
      whileTap={{ scale: 0.94 }}
    >
      <span className="relative z-10">LAUNCH DASHBOARD</span>
      <ArrowRight size={16} className="relative z-10 transition-transform duration-300 group-hover:translate-x-2" />
      <span className="absolute inset-0 bg-white/15 scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
    </motion.button>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN LANDING PAGE
   ═══════════════════════════════════════════════════ */
export default function Landing({ onEnterDashboard }) {
  const { scrollY } = useScroll();

  return (
    <div className="bg-deep text-text-primary overflow-x-hidden relative">

      {/* ░░░░░ LAYER 1 — AURORA SWEEP ░░░░░
           A slow-moving gradient band sweeping the top of the viewport,
           creating an "atmospheric ceiling" with aurora-like motion. */}
      <motion.div
        className="fixed pointer-events-none z-0"
        style={{
          top: '-30%', left: '-20%', right: '-20%', height: '80%',
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(0,207,255,0.055) 0%, rgba(0,230,118,0.02) 40%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{ x: ['-5%', '5%', '-3%', '5%', '-5%'], y: [0, '3%', '-2%', '1%', 0] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ░░░░░ LAYER 2 — DEPTH ORBS (5 volumetric glows) ░░░░░
           Multiple large softly glowing orbs at different positions
           with different animation speeds to create deep layered atmosphere. */}

      {/* Orb A — cyan top-left, slow drift */}
      <motion.div className="fixed pointer-events-none z-0"
        style={{ top: '-8%', left: '-12%', width: '55%', height: '55%',
          background: 'radial-gradient(ellipse, rgba(0,207,255,0.05) 0%, rgba(0,207,255,0.02) 35%, transparent 65%)',
          filter: 'blur(60px)',
        }}
        animate={{ x: [0, 60, -25, 40, 0], y: [0, -40, 30, -20, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Orb B — green mid-right, medium speed */}
      <motion.div className="fixed pointer-events-none z-0"
        style={{ top: '20%', right: '-18%', width: '50%', height: '50%',
          background: 'radial-gradient(ellipse, rgba(0,230,118,0.035) 0%, rgba(0,207,255,0.015) 40%, transparent 65%)',
          filter: 'blur(70px)',
        }}
        animate={{ x: [0, -50, 20, -30, 0], y: [0, 30, -40, 15, 0] }}
        transition={{ duration: 35, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
      />

      {/* Orb C — deep red bottom-left, slow */}
      <motion.div className="fixed pointer-events-none z-0"
        style={{ bottom: '-10%', left: '-5%', width: '45%', height: '45%',
          background: 'radial-gradient(ellipse, rgba(255,82,82,0.04) 0%, rgba(255,145,0,0.015) 40%, transparent 65%)',
          filter: 'blur(60px)',
        }}
        animate={{ x: [0, 35, -20, 30, 0], y: [0, -25, 35, -10, 0] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'easeInOut', delay: 8 }}
      />

      {/* Orb D — cyan bottom-right, faster */}
      <motion.div className="fixed pointer-events-none z-0"
        style={{ bottom: '-15%', right: '-12%', width: '48%', height: '48%',
          background: 'radial-gradient(ellipse, rgba(0,207,255,0.04) 0%, transparent 60%)',
          filter: 'blur(80px)',
        }}
        animate={{ x: [0, -40, 25, -15, 0], y: [0, 20, -30, 10, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 12 }}
      />

      {/* Orb E — center hero subtle warm pulse */}
      <motion.div className="fixed pointer-events-none z-0"
        style={{ top: '30%', left: '25%', width: '50%', height: '40%',
          background: 'radial-gradient(ellipse, rgba(0,207,255,0.02) 0%, transparent 60%)',
          filter: 'blur(80px)',
        }}
        animate={{ opacity: [0.4, 1, 0.6, 1, 0.4], scale: [1, 1.08, 0.96, 1.04, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      {/* ░░░░░ LAYER 3 — GRID (subtle depth grid) ░░░░░ */}
      <div className="fixed inset-0 bg-grid-animated pointer-events-none z-0 opacity-40" />

      {/* ░░░░░ LAYER 4 — LIGHT BEAMS (3 sweeping cyan streaks) ░░░░░ */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {[
          { left: '15%', dur: 26, delay: 0,  rot: -12, color: 'rgba(0,207,255,0.10)' },
          { left: '50%', dur: 38, delay: 9,  rot: -5,  color: 'rgba(0,230,118,0.07)' },
          { left: '78%', dur: 32, delay: 18, rot: 8,   color: 'rgba(0,207,255,0.08)' },
        ].map((b, i) => (
          <div key={i} className="light-beam"
            style={{
              left: b.left,
              '--beam-dur': `${b.dur}s`,
              '--beam-delay': `${b.delay}s`,
              transform: `rotate(${b.rot}deg)`,
              background: `linear-gradient(to bottom, transparent 0%, ${b.color} 30%, ${b.color} 50%, transparent 100%)`,
            }}
          />
        ))}
      </div>

      {/* ░░░░░ LAYER 5 — VIGNETTE (radial edge darkening) ░░░░░ */}
      <div className="fixed inset-0 pointer-events-none z-0"
        style={{ background: 'radial-gradient(ellipse 100% 80% at 50% 50%, transparent 50%, rgba(4,11,22,0.55) 100%)' }}
      />

      {/* ░░░░░ LAYER 6 — PARTICLES (floating motes) ░░░░░ */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {Array.from({ length: 28 }).map((_, i) => (
          <div key={i} className="particle"
            style={{
              left: `${(i / 28) * 100 + (Math.random() - 0.5) * 4}%`,
              bottom: '-4px',
              width: `${0.8 + (i % 3) * 0.6}px`,
              height: `${0.8 + (i % 3) * 0.6}px`,
              '--duration': `${14 + (i % 7) * 3}s`,
              '--delay': `${(i * 0.65) % 12}s`,
              opacity: 0.1 + (i % 5) * 0.05,
            }}
          />
        ))}
      </div>

      {/* ░░░░░ LAYER 7 — NOISE TEXTURE (film grain) ░░░░░ */}
      <div className="noise-overlay" />

      <CursorGlow />
      <LandingNav onEnter={onEnterDashboard} />
      <HeroSection scrollY={scrollY} onEnter={onEnterDashboard} />
      <CigaretteSection />
      <ImpactSection />
      <CapabilitiesSection />
      <DataSection />
      <CTASection onEnter={onEnterDashboard} />
      <LandingFooter />
    </div>
  );
}
