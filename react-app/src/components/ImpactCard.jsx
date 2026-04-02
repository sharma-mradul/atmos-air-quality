import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

export default function ImpactCard() {
  return (
    <motion.div
      className="relative rounded-[32px] p-8 border border-accent-red/[0.08] overflow-hidden cursor-pointer"
      style={{
        background: 'linear-gradient(175deg, rgba(40,12,12,0.6) 0%, rgba(12,29,51,0.8) 35%, rgba(6,14,28,0.95) 100%)',
        boxShadow: '0 12px 60px rgba(0,0,0,0.45), 0 2px 8px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,82,82,0.05)',
      }}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -6,
        scale: 1.01,
        boxShadow: '0 20px 80px rgba(0,0,0,0.5), 0 4px 16px rgba(0,0,0,0.3), 0 0 60px rgba(255,82,82,0.1), 0 0 120px rgba(255,82,82,0.04)',
      }}
    >
      {/* Red glow top bar — thicker, more dramatic */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[3px]"
        style={{ background: 'linear-gradient(90deg, transparent 0%, #FF5252 30%, #FF9100 70%, transparent 100%)' }}
        animate={{
          opacity: [0.6, 1, 0.6],
          boxShadow: ['0 0 10px rgba(255,82,82,0.3)', '0 0 25px rgba(255,82,82,0.6)', '0 0 10px rgba(255,82,82,0.3)'],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Ambient red glow — larger, more dramatic */}
      <div className="absolute -top-[30%] left-[10%] w-[80%] h-[60%] bg-[radial-gradient(ellipse,rgba(255,82,82,0.08)_0%,transparent_65%)] pointer-events-none" />
      <div className="absolute -bottom-[20%] -right-[15%] w-[50%] h-[50%] bg-[radial-gradient(circle,rgba(255,82,82,0.04)_0%,transparent_60%)] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-[10px] flex items-center justify-center bg-accent-red/10">
            <AlertTriangle size={16} className="text-accent-red" />
          </div>
          <span className="text-[9px] tracking-[3px] text-text-dim font-bold">HEALTH ADVISORY</span>
        </div>
        <motion.span
          className="w-3 h-3 rounded-full bg-accent-red"
          animate={{
            scale: [1, 1.4, 1],
            boxShadow: ['0 0 8px rgba(255,82,82,0.4)', '0 0 24px rgba(255,82,82,0.8)', '0 0 8px rgba(255,82,82,0.4)'],
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Hero text — THE DRAMATIC INSIGHT */}
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-[26px] sm:text-[28px] font-bold leading-[1.35] mb-2 text-text-primary">
          Breathing this air is equivalent to smoking
        </p>
        <div className="flex items-baseline gap-3 mb-4">
          <motion.span
            className="text-[72px] sm:text-[80px] font-black -tracking-[4px] text-accent-red leading-none"
            style={{ textShadow: '0 0 40px rgba(255,82,82,0.4), 0 0 80px rgba(255,82,82,0.15)' }}
            animate={{
              textShadow: [
                '0 0 30px rgba(255,82,82,0.3), 0 0 60px rgba(255,82,82,0.1)',
                '0 0 50px rgba(255,82,82,0.5), 0 0 100px rgba(255,82,82,0.2)',
                '0 0 30px rgba(255,82,82,0.3), 0 0 60px rgba(255,82,82,0.1)',
              ],
              scale: [1, 1.03, 1],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            3
          </motion.span>
          <div>
            <span className="text-[28px] sm:text-[32px] font-bold text-accent-red -tracking-[1px]"
              style={{ textShadow: '0 0 16px rgba(255,82,82,0.2)' }}
            >
              cigarettes
            </span>
            <span className="text-[22px] text-text-secondary font-medium ml-2">today</span>
          </div>
        </div>
      </motion.div>

      {/* Description */}
      <motion.p
        className="text-[13px] leading-[1.75] text-text-secondary mb-6 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.6 }}
      >
        Prolonged outdoor activity in the Central District area will cause significant respiratory strain. Seek filtered indoor spaces.
      </motion.p>

      {/* Actions */}
      <motion.div
        className="flex items-center gap-3 relative z-10"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="relative overflow-hidden inline-flex items-center gap-2 text-[10px] font-bold tracking-[2px] text-accent-green py-[12px] px-6 border border-accent-green/20 rounded-[12px] transition-all duration-400 group hover:border-accent-green/50 hover:shadow-[0_0_30px_rgba(0,230,118,0.15),0_0_60px_rgba(0,230,118,0.05)] hover:-translate-y-0.5 backdrop-blur-md">
          <span className="absolute inset-0 bg-gradient-to-r from-accent-green/12 to-accent-green/[0.02] scale-x-0 origin-left transition-transform duration-600 ease-out group-hover:scale-x-100" />
          <span className="relative z-10">VIEW HEALTH PROFILE</span>
        </button>
        <button className="w-[40px] h-[40px] flex items-center justify-center rounded-[12px] border border-white/[0.06] text-text-secondary transition-all duration-300 backdrop-blur-md hover:text-accent-cyan hover:border-accent-cyan/20 hover:bg-accent-cyan/5 hover:shadow-[0_0_20px_rgba(0,207,255,0.1)] hover:-translate-y-0.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 17l9.2-9.2M17 17V7H7" />
          </svg>
        </button>
      </motion.div>
    </motion.div>
  );
}
