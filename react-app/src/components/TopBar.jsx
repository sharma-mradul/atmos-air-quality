import { motion } from 'framer-motion';
import { Search, User } from 'lucide-react';

export default function TopBar() {
  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 h-[56px] flex items-center justify-between px-5 glass-heavy border-b border-white/[0.03]"
      initial={{ y: -56, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center gap-3">
        <button className="flex flex-col gap-[3.5px] p-1.5 group" aria-label="Menu">
          <motion.span
            className="block w-[18px] h-[1.5px] bg-text-dim rounded-sm transition-colors group-hover:bg-accent-cyan"
            whileHover={{ width: 22 }}
          />
          <motion.span className="block w-[13px] h-[1.5px] bg-text-dim rounded-sm transition-all group-hover:bg-accent-cyan group-hover:w-[18px]" />
          <motion.span className="block w-[18px] h-[1.5px] bg-text-dim rounded-sm transition-colors group-hover:bg-accent-cyan" />
        </button>
        <div className="relative">
          <span className="text-lg font-black tracking-[5px] text-text-primary">ATMOS</span>
          <motion.span
            className="absolute bottom-[-3px] left-0 h-[1px] bg-gradient-to-r from-accent-cyan/50 to-transparent"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ delay: 0.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <motion.button
          className="w-9 h-9 flex items-center justify-center rounded-[10px] text-text-dim transition-all hover:text-accent-cyan hover:bg-accent-cyan/[0.04]"
          aria-label="Search"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
        >
          <Search size={17} strokeWidth={1.8} />
        </motion.button>
        <motion.div
          className="w-[34px] h-[34px] rounded-[10px] bg-gradient-to-br from-accent-cyan to-accent-green flex items-center justify-center text-deep cursor-pointer"
          style={{ boxShadow: '0 0 20px rgba(0,207,255,0.25)' }}
          whileHover={{
            scale: 1.08,
            boxShadow: '0 0 30px rgba(0,207,255,0.4), 0 0 60px rgba(0,207,255,0.15)',
          }}
          whileTap={{ scale: 0.92 }}
        >
          <User size={15} strokeWidth={2} />
        </motion.div>
      </div>
    </motion.header>
  );
}
