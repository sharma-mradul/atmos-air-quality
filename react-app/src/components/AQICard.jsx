import { motion } from 'framer-motion';
import Gauge from './Gauge';

export default function AQICard() {
  return (
    <motion.div
      className="relative rounded-[32px] py-10 px-6 border border-white/[0.03] overflow-hidden"
      style={{
        background: 'linear-gradient(170deg, rgba(12,29,51,0.85) 0%, rgba(6,14,28,0.95) 60%, rgba(4,11,22,0.98) 100%)',
        boxShadow: '0 8px 60px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.02)',
      }}
      initial={{ opacity: 0, scale: 0.92, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -4,
        boxShadow: '0 16px 80px rgba(0,0,0,0.5), 0 4px 20px rgba(0,0,0,0.3), 0 0 40px rgba(255,82,82,0.06)',
      }}
    >
      {/* Multi-layer ambient glow */}
      <div className="absolute -top-[60%] -left-[20%] w-[140%] h-[140%] bg-[radial-gradient(circle_at_50%_85%,rgba(255,82,82,0.07)_0%,transparent_50%)] pointer-events-none" />
      <div className="absolute -bottom-[40%] -right-[20%] w-[80%] h-[80%] bg-[radial-gradient(circle,rgba(0,207,255,0.03)_0%,transparent_50%)] pointer-events-none" />

      {/* Top gradient line — wider glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(0,207,255,0.12)] to-transparent" />

      {/* Corner accent lines */}
      <div className="absolute top-0 left-0 w-[60px] h-[1px] bg-gradient-to-r from-accent-cyan/20 to-transparent" />
      <div className="absolute top-0 left-0 w-[1px] h-[60px] bg-gradient-to-b from-accent-cyan/20 to-transparent" />
      <div className="absolute bottom-0 right-0 w-[60px] h-[1px] bg-gradient-to-l from-accent-red/10 to-transparent" />
      <div className="absolute bottom-0 right-0 w-[1px] h-[60px] bg-gradient-to-t from-accent-red/10 to-transparent" />

      <motion.p
        className="text-[9px] tracking-[5px] text-text-dim text-center font-bold mb-5 relative z-10"
        initial={{ opacity: 0, letterSpacing: '8px' }}
        animate={{ opacity: 1, letterSpacing: '5px' }}
        transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        AIR QUALITY INDEX
      </motion.p>

      <Gauge value={168} max={300} />

      {/* Bottom info bar */}
      <motion.div
        className="flex items-center justify-center gap-6 mt-6 pt-5 border-t border-white/[0.03] relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5, duration: 0.8 }}
      >
        {[
          { label: 'AQI SCALE', value: 'US EPA' },
          { label: 'UPDATED', value: '2 min ago' },
          { label: 'STATION', value: 'TR-0842' },
        ].map(item => (
          <div key={item.label} className="text-center">
            <div className="text-[7px] tracking-[2px] text-text-dim font-bold mb-1">{item.label}</div>
            <div className="text-[10px] font-bold text-text-secondary -tracking-[0.2px]">{item.value}</div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
