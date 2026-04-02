import { motion } from 'framer-motion';
import ScreenWrapper from '../components/ScreenWrapper';
import SectionContainer from '../components/SectionContainer';

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

const impacts = [
  { icon: '🫁', title: 'Respiratory', desc: 'Reduced lung function. Avoid strenuous outdoor exercise.', severity: 'High', sevClass: 'text-accent-red bg-accent-red/10' },
  { icon: '❤️', title: 'Cardiovascular', desc: 'Increased strain on the heart. Monitor blood pressure.', severity: 'Moderate', sevClass: 'text-accent-orange bg-accent-orange/10' },
  { icon: '👁️', title: 'Eye Irritation', desc: 'Burning and watering likely. Wear protective eyewear.', severity: 'Moderate', sevClass: 'text-accent-orange bg-accent-orange/10' },
  { icon: '🧠', title: 'Cognitive', desc: 'Potential reduced focus and mild headaches from prolonged exposure.', severity: 'Low', sevClass: 'text-accent-green bg-accent-green/10' },
];

const recommendations = [
  { icon: '🏠', title: 'Stay Indoors', desc: 'Keep windows closed. Use air purifiers if available.' },
  { icon: '😷', title: 'Wear N95 Mask', desc: 'Essential for outdoor travel in current conditions.' },
  { icon: '💊', title: 'Carry Medication', desc: 'Keep rescue inhalers and allergy medication nearby.' },
];

export default function Health({ direction }) {
  return (
    <ScreenWrapper direction={direction}>
      <motion.div variants={stagger} initial="initial" animate="animate">
        <motion.div variants={fadeUp} className="pt-4 pb-6">
          <span className="text-[9px] tracking-[3px] text-text-dim font-bold">BIOMETRIC ADVISORY</span>
          <h1 className="text-[34px] font-black leading-[1.08] mt-2.5 -tracking-[1.2px] bg-gradient-to-b from-text-primary to-text-primary/65 bg-clip-text text-transparent">
            Health<br />Impact
          </h1>
        </motion.div>

        {/* Risk Summary */}
        <motion.div variants={fadeUp}
          className="relative rounded-[28px] p-6 border border-border-subtle mb-[18px] overflow-hidden backdrop-blur-sm"
          style={{ background: 'linear-gradient(165deg, rgba(15,33,55,1) 0%, rgba(11,24,41,0.9) 100%)', boxShadow: '0 4px 24px rgba(0,0,0,0.25)' }}
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent-red via-accent-orange to-transparent" />
          <div className="flex items-center gap-3.5 mb-3.5">
            <span className="text-[9px] tracking-[2px] font-extrabold py-[5px] px-3.5 rounded-md bg-accent-red/12 text-accent-red shadow-[0_0_12px_rgba(255,82,82,0.08)]">HIGH RISK</span>
            <span className="text-sm font-extrabold text-text-secondary -tracking-[0.3px]">AQI 168</span>
          </div>
          <p className="text-[13px] leading-[1.7] text-text-secondary">
            Current air quality poses significant health risks for sensitive groups and moderate risks for the general population.
          </p>
        </motion.div>

        {/* Impact Cards Grid */}
        <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3 mb-6">
          {impacts.map((item, i) => (
            <motion.div key={item.title}
              className="rounded-2xl p-5 border border-border-subtle backdrop-blur-sm"
              style={{ background: 'linear-gradient(160deg, rgba(15,33,55,1) 0%, rgba(11,24,41,0.9) 100%)', boxShadow: '0 4px 24px rgba(0,0,0,0.25)' }}
              whileHover={{ y: -4, scale: 1.01, boxShadow: '0 12px 48px rgba(0,0,0,0.4)', borderColor: 'rgba(255,255,255,0.08)' }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="text-[26px] mb-3">{item.icon}</div>
              <h4 className="text-sm font-bold mb-2">{item.title}</h4>
              <p className="text-[11px] leading-[1.6] text-text-secondary mb-3">{item.desc}</p>
              <span className={`text-[8px] tracking-[1.5px] font-extrabold py-1 px-2.5 rounded-[5px] ${item.sevClass}`}>
                Severity: {item.severity}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Recommendations */}
        <motion.div variants={fadeUp}>
          <SectionContainer title="RECOMMENDATIONS">
            <div className="flex flex-col gap-2.5">
              {recommendations.map((rec) => (
                <motion.div key={rec.title}
                  className="flex gap-4 items-start rounded-2xl p-[18px_20px] border border-border-subtle backdrop-blur-sm"
                  style={{ background: 'linear-gradient(160deg, rgba(15,33,55,1) 0%, rgba(11,24,41,0.9) 100%)', boxShadow: '0 4px 24px rgba(0,0,0,0.25)' }}
                  whileHover={{ x: 6, borderColor: 'rgba(0,207,255,0.08)' }}
                >
                  <span className="text-[22px] flex-shrink-0 mt-0.5">{rec.icon}</span>
                  <div>
                    <strong className="text-sm font-bold block mb-1">{rec.title}</strong>
                    <p className="text-[11px] text-text-secondary leading-[1.6]">{rec.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </SectionContainer>
        </motion.div>
      </motion.div>
    </ScreenWrapper>
  );
}
