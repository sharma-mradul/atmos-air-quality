import { motion } from 'framer-motion';
import ScreenWrapper from '../components/ScreenWrapper';
import AQICard from '../components/AQICard';
import ImpactCard from '../components/ImpactCard';
import PollutantCard from '../components/PollutantCard';
import SectionContainer from '../components/SectionContainer';

const pollutants = [
  { id: 'pm25', label: 'PM2.5', value: 88.2, unit: 'μg/m³', status: 'DANGER', statusClass: 'status-danger', barPercent: 74, barColor: '#FF5252' },
  { id: 'pm10', label: 'PM10', value: 42.1, unit: 'μg/m³', status: 'NORMAL', statusClass: 'status-normal', barPercent: 35, barColor: '#00E676' },
  { id: 'co', label: 'CO', value: 0.8, unit: 'mg/m³', status: 'NORMAL', statusClass: 'status-normal', barPercent: 12, barColor: '#00E676' },
  { id: 'no2', label: 'NO2', value: 14.5, unit: 'ppb', status: 'NORMAL', statusClass: 'status-normal', barPercent: 24, barColor: '#00CFFF' },
  { id: 'o3', label: 'O3', value: 112, unit: 'ppb', status: 'ELEVATED', statusClass: 'status-elevated', barPercent: 56, barColor: '#FFEA00', fullWidth: true },
];

const plumeStats = [
  { icon: '🌡', label: 'TEMPERATURE', value: '24.2°C' },
  { icon: '💧', label: 'HUMIDITY', value: '62%' },
  { icon: '💨', label: 'WIND VELOCITY', value: '12.4 km/h' },
  { icon: '🔵', label: 'PRESSURE', value: '1012 hPa' },
];

/* Stagger container with larger delays */
const stagger = {
  animate: { transition: { staggerChildren: 0.18 } },
};

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.9, y: 30 },
  animate: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export default function Dashboard({ direction }) {
  return (
    <ScreenWrapper direction={direction}>
      <motion.div variants={stagger} initial="initial" animate="animate">

        {/* Station Header — more dramatic entrance */}
        <motion.div variants={fadeUp} className="pt-6 pb-3">
          <motion.span
            className="inline-block text-[8px] tracking-[4px] text-text-dim font-bold uppercase"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            STATION ID: TR-0842
          </motion.span>
          <motion.h1
            className="text-[32px] font-black leading-[1.08] mt-2.5 mb-3 -tracking-[1px] bg-gradient-to-b from-text-primary via-text-primary/90 to-text-primary/50 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            Central District Metro
          </motion.h1>
          <motion.div
            className="flex items-center gap-2.5 text-[10px] tracking-[2.5px] text-text-secondary font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <span className="relative w-2.5 h-2.5 rounded-full bg-accent-green shadow-[0_0_16px_rgba(0,230,118,0.6)]">
              <span className="absolute inset-[-5px] rounded-full border border-accent-green/15 animate-ping" />
              <span className="absolute inset-[-10px] rounded-full border border-accent-green/5" />
            </span>
            METROPOLIS CORE, SECTOR 6
          </motion.div>
        </motion.div>

        {/* AQI Ring — Hero with scale entrance */}
        <motion.div variants={scaleIn} className="py-4">
          <AQICard />
        </motion.div>

        {/* ===== THE DRAMATIC IMPACT MOMENT ===== */}
        <motion.div variants={fadeUp} className="mb-8">
          <ImpactCard />
        </motion.div>

        {/* Pollutant Grid — with more gap */}
        <motion.div variants={fadeUp}>
          <SectionContainer title="TELEMETRY / POLLUTANTS">
            <div className="grid grid-cols-2 gap-3.5">
              {pollutants.map((p, i) => (
                <PollutantCard key={p.id} {...p} index={i} />
              ))}
            </div>
          </SectionContainer>
        </motion.div>

        {/* Plume Tracking — cinematic card */}
        <motion.div variants={fadeUp}>
          <div className="rounded-[28px] border border-white/[0.03] overflow-hidden"
            style={{
              background: 'linear-gradient(165deg, rgba(12,29,51,0.8) 0%, rgba(6,14,28,0.95) 100%)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.35)',
              backdropFilter: 'blur(12px)',
            }}>
            {/* Map area */}
            <div className="relative h-[180px] overflow-hidden"
              style={{
                background: 'radial-gradient(ellipse at 60% 50%, rgba(0,207,255,0.07) 0%, transparent 55%), radial-gradient(ellipse at 30% 70%, rgba(0,207,255,0.04) 0%, transparent 50%), linear-gradient(180deg, rgba(4,11,22,0.9) 0%, rgba(12,29,51,1) 100%)',
              }}>
              {/* Animated grid */}
              <div className="absolute inset-0 bg-grid-animated" />

              {/* Scan line */}
              <motion.div
                className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent-cyan/20 to-transparent"
                animate={{ top: ['0%', '100%'] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              />

              {/* Animated particles */}
              {Array.from({ length: 18 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: `${1.5 + Math.random() * 2}px`,
                    height: `${1.5 + Math.random() * 2}px`,
                    background: `rgba(0,207,255,${0.3 + Math.random() * 0.4})`,
                    left: `${Math.random() * 80 + 5}%`,
                    top: `${Math.random() * 80 + 10}%`,
                    boxShadow: '0 0 4px rgba(0,207,255,0.3)',
                  }}
                  animate={{
                    opacity: [0, 0.8, 0.3, 0],
                    x: [0, 60 + Math.random() * 40],
                    y: [0, -30 - Math.random() * 20],
                    scale: [0.3, 1.2, 0.2],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 6,
                    repeat: Infinity,
                    delay: Math.random() * 8,
                    ease: 'easeInOut',
                  }}
                />
              ))}

              <span className="absolute bottom-3 left-4 text-[8px] tracking-[3px] text-accent-cyan font-bold flex items-center gap-2" style={{ textShadow: '0 0 12px rgba(0,207,255,0.4)' }}>
                <motion.span
                  className="w-1.5 h-1.5 rounded-full bg-accent-cyan"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                LIVE PLUME TRACKING
              </span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 p-5">
              {plumeStats.map((s, i) => (
                <motion.div
                  key={s.label}
                  className="flex items-start gap-2.5 p-2.5 rounded-[12px] transition-all duration-300 hover:bg-white/[0.02] group cursor-pointer"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="text-base mt-0.5">{s.icon}</span>
                  <div>
                    <div className="text-[7px] tracking-[2.5px] text-text-dim font-bold mb-0.5">{s.label}</div>
                    <div className="text-[15px] font-bold text-text-primary -tracking-[0.3px] group-hover:text-accent-cyan transition-colors duration-300">{s.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom breathing space */}
        <div className="h-6" />

      </motion.div>
    </ScreenWrapper>
  );
}
