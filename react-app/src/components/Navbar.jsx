import { motion } from 'framer-motion';
import { LayoutDashboard, MapPin, Activity, Heart, Globe } from 'lucide-react';

const tabs = [
  { id: 'dashboard', label: 'DASHBOARD', icon: LayoutDashboard },
  { id: 'local', label: 'LOCAL', icon: MapPin },
  { id: 'forecast', label: 'FORECAST', icon: Activity },
  { id: 'health', label: 'HEALTH', icon: Heart },
  { id: 'cities', label: 'CITIES', icon: Globe },
];

export default function Navbar({ active, onChange }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-heavy border-t border-white/[0.04] pb-[env(safe-area-inset-bottom,0px)]">
      <div className="h-[76px] flex items-center justify-around max-w-[480px] mx-auto relative">

        {/* Background glow that follows active tab */}
        <motion.div
          className="absolute top-0 h-full pointer-events-none"
          style={{ width: '20%' }}
          animate={{
            left: `${tabs.findIndex(t => t.id === active) * 20}%`,
          }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,207,255,0.06)_0%,transparent_70%)]" />
        </motion.div>

        {tabs.map((tab) => {
          const isActive = active === tab.id;
          const Icon = tab.icon;
          return (
            <motion.button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`relative flex flex-col items-center gap-[6px] px-4 py-3 rounded-[14px] min-w-[58px] transition-colors duration-300
                ${isActive ? 'text-accent-cyan' : 'text-text-dim hover:text-text-secondary'}`}
              whileTap={{ scale: 0.88 }}
              whileHover={{ y: isActive ? 0 : -2 }}
            >
              {/* Active indicator — glowing line */}
              {isActive && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute -top-[1px] left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-accent-cyan"
                  style={{
                    boxShadow: '0 0 8px rgba(0,207,255,0.6), 0 0 20px rgba(0,207,255,0.3), 0 0 40px rgba(0,207,255,0.1)',
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: 32 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}

              {/* Icon with glow */}
              <motion.div
                animate={isActive ? {
                  filter: 'drop-shadow(0 0 8px rgba(0,207,255,0.5))',
                } : {
                  filter: 'drop-shadow(0 0 0px transparent)',
                }}
                transition={{ duration: 0.3 }}
              >
                <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
              </motion.div>

              {/* Label */}
              <span className={`text-[7px] tracking-[1.8px] font-bold transition-all duration-300
                ${isActive ? 'opacity-100' : 'opacity-50'}`}>
                {tab.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
