import { motion } from 'framer-motion';

export default function SectionContainer({ title, children, className = '' }) {
  return (
    <section className={`mb-7 ${className}`}>
      {title && (
        <motion.h2
          className="relative pl-4 mb-5 text-[9px] tracking-[4px] text-text-dim font-bold flex items-center gap-3"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-full overflow-hidden">
            <motion.span
              className="block w-full bg-accent-cyan"
              initial={{ height: 0 }}
              animate={{ height: '100%' }}
              transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ boxShadow: '0 0 8px rgba(0,207,255,0.4)' }}
            />
          </span>
          {title}
          <span className="flex-1 h-[1px] bg-gradient-to-r from-white/[0.04] to-transparent" />
        </motion.h2>
      )}
      {children}
    </section>
  );
}
