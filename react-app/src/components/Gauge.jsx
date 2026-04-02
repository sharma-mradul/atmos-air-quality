import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

export default function Gauge({ value = 168, max = 300 }) {
  const [displayValue, setDisplayValue] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const animRef = useRef(null);

  useEffect(() => {
    const duration = 2600;
    const start = performance.now();
    const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -12 * t));

    function step(ts) {
      const progress = Math.min((ts - start) / duration, 1);
      const easedProgress = easeOutExpo(progress);
      setDisplayValue(Math.round(easedProgress * value));
      if (progress < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        setIsComplete(true);
      }
    }

    const timer = setTimeout(() => {
      animRef.current = requestAnimationFrame(step);
    }, 800);

    return () => {
      clearTimeout(timer);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [value]);

  const percent = Math.min(value / max, 1);
  const arcLength = 400 * percent;

  return (
    <div className="relative w-[280px] h-[280px] mx-auto sm:w-[320px] sm:h-[320px] hero-glow">

      {/* Outer breathing ring */}
      <motion.div
        className="absolute inset-[-20px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(255,82,82,0.06) 40%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <svg viewBox="0 0 200 200" className="w-full h-full relative z-10 aqi-arc-glow">
        <defs>
          <linearGradient id="aqiGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00E676" />
            <stop offset="25%" stopColor="#B2FF59" />
            <stop offset="45%" stopColor="#FFEA00" />
            <stop offset="65%" stopColor="#FF9100" />
            <stop offset="85%" stopColor="#FF5252" />
            <stop offset="100%" stopColor="#D50000" />
          </linearGradient>
          <filter id="arcGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="outerRingGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Very outer pulse ring */}
        <motion.circle
          cx="100" cy="100" r="95" fill="none" stroke="rgba(0,207,255,0.03)" strokeWidth="0.5"
          strokeDasharray="400 200" strokeDashoffset="-100"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Outer ambient ring */}
        <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(0,207,255,0.04)" strokeWidth="0.8"
          strokeDasharray="400 134" strokeDashoffset="-67" filter="url(#outerRingGlow)" />

        {/* Background track */}
        <circle cx="100" cy="100" r="85" fill="none" stroke="rgba(20,45,72,0.4)" strokeWidth="3.5"
          strokeDasharray="400 134" strokeDashoffset="-67" strokeLinecap="round" />

        {/* Active arc — thinner, more elegant */}
        <motion.circle
          cx="100" cy="100" r="85" fill="none" stroke="url(#aqiGrad)" strokeWidth="3.5"
          strokeDashoffset="-67" strokeLinecap="round" filter="url(#arcGlow)"
          initial={{ strokeDasharray: '0 534' }}
          animate={{ strokeDasharray: `${arcLength} ${534 - arcLength}` }}
          transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
        />

        {/* Inner glow ring */}
        <circle cx="100" cy="100" r="79" fill="none" stroke="rgba(0,207,255,0.015)" strokeWidth="0.5"
          strokeDasharray="400 134" strokeDashoffset="-67" />

        {/* Tick marks */}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i / 24) * 270 - 135;
          const rad = (angle * Math.PI) / 180;
          const inner = 76;
          const outer = i % 6 === 0 ? 72 : 74;
          return (
            <line
              key={i}
              x1={100 + inner * Math.cos(rad)}
              y1={100 + inner * Math.sin(rad)}
              x2={100 + outer * Math.cos(rad)}
              y2={100 + outer * Math.sin(rad)}
              stroke={i % 6 === 0 ? 'rgba(0,207,255,0.12)' : 'rgba(0,207,255,0.04)'}
              strokeWidth={i % 6 === 0 ? 1.2 : 0.5}
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
        {/* AQI Number — HUGE and dominant */}
        <motion.span
          className="text-[96px] sm:text-[110px] font-black leading-none -tracking-[6px]"
          style={{
            color: '#F0F4F8',
            textShadow: '0 0 80px rgba(255,82,82,0.3), 0 0 160px rgba(255,82,82,0.12), 0 4px 20px rgba(0,0,0,0.5)',
          }}
          initial={{ opacity: 0, scale: 0.6, filter: 'blur(12px)' }}
          animate={{
            opacity: 1,
            scale: 1,
            filter: 'blur(0px)',
            textShadow: [
              '0 0 60px rgba(255,82,82,0.2), 0 0 120px rgba(255,82,82,0.08), 0 4px 20px rgba(0,0,0,0.5)',
              '0 0 100px rgba(255,82,82,0.35), 0 0 200px rgba(255,82,82,0.15), 0 4px 20px rgba(0,0,0,0.5)',
              '0 0 60px rgba(255,82,82,0.2), 0 0 120px rgba(255,82,82,0.08), 0 4px 20px rgba(0,0,0,0.5)',
            ],
          }}
          transition={{
            opacity: { delay: 0.8, duration: 1 },
            scale: { delay: 0.8, duration: 1.2, ease: [0.22, 1, 0.36, 1] },
            filter: { delay: 0.8, duration: 1.2 },
            textShadow: { delay: 3, duration: 4, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          {displayValue}
        </motion.span>

        {/* Status badge */}
        <motion.div
          className="flex items-center gap-2 mt-3"
          initial={{ opacity: 0, y: 8, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 3.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            className="w-2 h-2 rounded-full bg-accent-red"
            animate={{
              boxShadow: ['0 0 4px rgba(255,82,82,0.4)', '0 0 12px rgba(255,82,82,0.8)', '0 0 4px rgba(255,82,82,0.4)'],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span
            className="text-[12px] tracking-[6px] text-accent-red font-black"
            style={{ textShadow: '0 0 24px rgba(255,82,82,0.35)' }}
          >
            UNHEALTHY AIR
          </span>
        </motion.div>
      </div>
    </div>
  );
}
