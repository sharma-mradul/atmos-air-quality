import { motion } from 'framer-motion';
import ScreenWrapper from '../components/ScreenWrapper';

const stations = [
  { name: 'Industrial Zone Alpha', distance: '2.4 km NW', aqi: 189, color: '#FF5252', barWidth: '63%' },
  { name: 'Riverside Park Monitor', distance: '1.1 km SE', aqi: 87, color: '#FFEA00', barWidth: '29%' },
  { name: 'Central Library Node', distance: '0.6 km E', aqi: 42, color: '#00E676', barWidth: '14%' },
  { name: 'Highway Corridor B7', distance: '3.8 km N', aqi: 156, color: '#FF9100', barWidth: '52%' },
  { name: 'University Campus', distance: '4.2 km SW', aqi: 35, color: '#00E676', barWidth: '12%' },
];

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = { animate: { transition: { staggerChildren: 0.08 } } };

export default function Local({ direction }) {
  return (
    <ScreenWrapper direction={direction}>
      <motion.div variants={stagger} initial="initial" animate="animate">
        <motion.div variants={fadeUp} className="pt-4 pb-6">
          <span className="text-[9px] tracking-[3px] text-text-dim font-bold">LOCAL INTELLIGENCE</span>
          <h1 className="text-[34px] font-black leading-[1.08] mt-2.5 -tracking-[1.2px] bg-gradient-to-b from-text-primary to-text-primary/65 bg-clip-text text-transparent">
            Nearby<br />Stations
          </h1>
        </motion.div>

        <div className="flex flex-col gap-2.5 mb-6">
          {stations.map((s, i) => (
            <motion.div
              key={s.name}
              variants={fadeUp}
              className="rounded-2xl p-[18px_20px] border border-border-subtle backdrop-blur-sm group cursor-pointer"
              style={{
                background: 'linear-gradient(160deg, rgba(15,33,55,1) 0%, rgba(11,24,41,0.9) 100%)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.25)',
              }}
              whileHover={{ y: -3, boxShadow: '0 12px 48px rgba(0,0,0,0.4)', borderColor: 'rgba(0,207,255,0.08)' }}
            >
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-sm font-semibold -tracking-[0.2px]">{s.name}</span>
                <span className="text-[10px] text-text-dim font-semibold tracking-[1px]">{s.distance}</span>
              </div>
              <div className="text-[30px] font-black -tracking-[1px] mb-2.5" style={{ color: s.color, textShadow: `0 0 20px ${s.color}33` }}>
                {s.aqi}
              </div>
              <div className="h-[2px] bg-white/[0.04] rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: s.color }}
                  initial={{ width: 0 }}
                  animate={{ width: s.barWidth }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Map placeholder */}
        <motion.div
          variants={fadeUp}
          className="rounded-[28px] h-[220px] border border-border-subtle relative overflow-hidden mb-6"
          style={{
            background: 'linear-gradient(165deg, rgba(15,33,55,1) 0%, rgba(11,24,41,0.9) 100%)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.25)',
          }}
        >
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 24px, rgba(0,207,255,0.03) 24px, rgba(0,207,255,0.03) 25px), repeating-linear-gradient(90deg, transparent, transparent 24px, rgba(0,207,255,0.03) 24px, rgba(0,207,255,0.03) 25px)`,
          }} />
          {[
            { top: '30%', left: '45%', aqi: 189, color: '#FF5252' },
            { top: '55%', left: '65%', aqi: 87, color: '#FFEA00' },
            { top: '60%', left: '40%', aqi: 42, color: '#00E676' },
            { top: '20%', left: '50%', aqi: 156, color: '#FF9100' },
          ].map((pin, i) => (
            <motion.div
              key={i}
              className="absolute w-[34px] h-[34px] rounded-full flex items-center justify-center backdrop-blur-sm"
              style={{
                top: pin.top, left: pin.left,
                background: `${pin.color}15`,
                border: `1.5px solid ${pin.color}`,
              }}
              animate={{ boxShadow: [`0 0 0 0 ${pin.color}40`, `0 0 0 10px ${pin.color}00`] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="text-[9px] font-extrabold text-text-primary">{pin.aqi}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </ScreenWrapper>
  );
}
