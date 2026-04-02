import { motion } from 'framer-motion';
import ScreenWrapper from '../components/ScreenWrapper';

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = { animate: { transition: { staggerChildren: 0.08 } } };

const cities = [
  { rank: '01', name: 'Central District', country: 'Metropolis', aqi: 168, label: 'Unhealthy', color: '#FF5252', bg: 'rgba(255,82,82,0.1)' },
  { rank: '02', name: 'New Delhi', country: 'India', aqi: 142, label: 'USG', color: '#FF5252', bg: 'rgba(255,82,82,0.1)' },
  { rank: '03', name: 'Beijing', country: 'China', aqi: 98, label: 'Moderate', color: '#FFEA00', bg: 'rgba(255,234,0,0.06)' },
  { rank: '04', name: 'Los Angeles', country: 'United States', aqi: 72, label: 'Moderate', color: '#FFEA00', bg: 'rgba(255,234,0,0.06)' },
  { rank: '05', name: 'Stockholm', country: 'Sweden', aqi: 34, label: 'Good', color: '#00E676', bg: 'rgba(0,230,118,0.06)' },
  { rank: '06', name: 'Reykjavik', country: 'Iceland', aqi: 18, label: 'Good', color: '#00E676', bg: 'rgba(0,230,118,0.06)' },
];

export default function Cities({ direction }) {
  return (
    <ScreenWrapper direction={direction}>
      <motion.div variants={stagger} initial="initial" animate="animate">
        <motion.div variants={fadeUp} className="pt-4 pb-6">
          <span className="text-[9px] tracking-[3px] text-text-dim font-bold">GLOBAL NETWORK</span>
          <h1 className="text-[34px] font-black leading-[1.08] mt-2.5 -tracking-[1.2px] bg-gradient-to-b from-text-primary to-text-primary/65 bg-clip-text text-transparent">
            City<br />Comparison
          </h1>
        </motion.div>

        <div className="flex flex-col gap-2.5">
          {cities.map((city, i) => (
            <motion.div
              key={city.rank}
              variants={fadeUp}
              className="flex items-center gap-4 rounded-2xl p-[18px_20px] border border-border-subtle backdrop-blur-sm cursor-pointer group"
              style={{
                background: 'linear-gradient(160deg, rgba(15,33,55,1) 0%, rgba(11,24,41,0.9) 100%)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.25)',
              }}
              whileHover={{
                y: -3,
                x: 3,
                boxShadow: '0 12px 48px rgba(0,0,0,0.4)',
                borderColor: 'rgba(0,207,255,0.08)',
              }}
            >
              <span className="text-[11px] font-black text-text-dim min-w-[24px] tracking-[1px]">{city.rank}</span>
              <div className="flex-1">
                <div className="text-[15px] font-bold -tracking-[0.2px]">{city.name}</div>
                <div className="text-[11px] text-text-dim mt-[3px] font-medium">{city.country}</div>
              </div>
              <div className="text-right py-2 px-3.5 rounded-[10px] min-w-[65px]" style={{ background: city.bg }}>
                <span className="text-2xl font-black block leading-none -tracking-[1px]" style={{ color: city.color, textShadow: `0 0 16px ${city.color}33` }}>
                  {city.aqi}
                </span>
                <span className="text-[8px] tracking-[1.5px] text-text-secondary font-bold mt-0.5 block">{city.label}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </ScreenWrapper>
  );
}
