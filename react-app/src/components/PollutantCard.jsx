import { motion } from 'framer-motion';

export default function PollutantCard({ label, value, unit, status, statusClass, barPercent, barColor, fullWidth = false, index = 0 }) {
  const statusColors = {
    'status-danger': 'text-accent-red bg-accent-red/[0.08] ring-1 ring-accent-red/10',
    'status-normal': 'text-accent-green bg-accent-green/[0.06] ring-1 ring-accent-green/10',
    'status-elevated': 'text-accent-yellow bg-accent-yellow/[0.06] ring-1 ring-accent-yellow/10',
    'status-warning': 'text-accent-orange bg-accent-orange/[0.08] ring-1 ring-accent-orange/10',
  };

  return (
    <motion.div
      className={`relative rounded-[20px] p-4 pb-4.5 border border-white/[0.03] overflow-hidden group cursor-pointer
        ${fullWidth ? 'col-span-2' : ''}`}
      style={{
        background: 'linear-gradient(165deg, rgba(12,29,51,0.75) 0%, rgba(6,14,28,0.9) 100%)',
        backdropFilter: 'blur(12px)',
      }}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.6 + index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -6,
        scale: 1.02,
        boxShadow: `0 20px 60px rgba(0,0,0,0.4), 0 0 30px ${barColor}08`,
        borderColor: `${barColor}18`,
      }}
    >
      {/* Top accent line that glows on hover */}
      <div className="absolute top-0 left-0 right-0 h-[1px] transition-all duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${barColor}15, transparent)`,
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${barColor}40, transparent)`,
          boxShadow: `0 0 10px ${barColor}20`,
        }}
      />

      <div className="flex items-center justify-between mb-2">
        <span className="text-[9px] tracking-[2.5px] text-text-dim font-bold group-hover:text-text-secondary transition-colors duration-300">{label}</span>
        <span className={`text-[7px] tracking-[1.5px] font-extrabold py-[3px] px-2 rounded-md ${statusColors[statusClass] || ''}`}>
          {status}
        </span>
      </div>

      <div className="mb-0.5 flex items-baseline gap-1">
        <span className="text-[28px] font-black text-text-primary leading-none -tracking-[1px] transition-all duration-300 group-hover:text-white">{value}</span>
        <span className="text-[10px] text-text-dim font-medium">{unit}</span>
      </div>

      {/* Thinner progress bar */}
      <div className="mt-3 h-[1.5px] bg-white/[0.03] rounded-full overflow-visible relative">
        <motion.div
          className="h-full rounded-full relative"
          style={{
            backgroundColor: barColor,
            boxShadow: `0 0 8px ${barColor}30`,
          }}
          initial={{ width: 0 }}
          animate={{ width: `${barPercent}%` }}
          transition={{ delay: 0.9 + index * 0.1, duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Glowing dot terminal */}
          <motion.span
            className="absolute right-[-3px] top-[-3px] w-[7px] h-[7px] rounded-full"
            style={{
              backgroundColor: barColor,
              boxShadow: `0 0 8px ${barColor}60, 0 0 16px ${barColor}30`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2 + index * 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
