import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import ScreenWrapper from '../components/ScreenWrapper';
import { Wind, AlertTriangle, Sun } from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

function ForecastChart() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const container = canvas.parentElement;
    canvas.width = container.offsetWidth * dpr;
    canvas.height = container.offsetHeight * dpr;
    canvas.style.width = container.offsetWidth + 'px';
    canvas.style.height = container.offsetHeight + 'px';
    ctx.scale(dpr, dpr);

    const w = container.offsetWidth, h = container.offsetHeight;
    const data = [145, 132, 158, 88, 22, 45, 62];
    const maxVal = 200;
    const pad = { top: 20, bottom: 30, left: 10, right: 10 };
    const cW = w - pad.left - pad.right, cH = h - pad.top - pad.bottom;

    const pts = data.map((v, i) => ({
      x: pad.left + (i / (data.length - 1)) * cW,
      y: pad.top + cH - (v / maxVal) * cH,
      value: v,
    }));

    const dur = 1800;
    const start = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3);

    function draw(ts) {
      const p = Math.min((ts - start) / dur, 1);
      const e = ease(p);
      ctx.clearRect(0, 0, w, h);

      // Grid
      ctx.strokeStyle = `rgba(0,207,255,${0.04 * Math.min(p * 3, 1)})`;
      ctx.lineWidth = 1;
      for (let i = 0; i < 5; i++) {
        const y = pad.top + (cH / 4) * i;
        ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(w - pad.right, y); ctx.stroke();
      }

      const apts = pts.map(pt => ({ x: pt.x, y: pad.top + cH + (pt.y - pad.top - cH) * e, value: pt.value }));

      // Fill
      const grad = ctx.createLinearGradient(0, pad.top, 0, h);
      grad.addColorStop(0, `rgba(0,207,255,${0.12 * e})`);
      grad.addColorStop(0.5, `rgba(0,207,255,${0.04 * e})`);
      grad.addColorStop(1, 'rgba(0,207,255,0)');
      ctx.beginPath();
      ctx.moveTo(apts[0].x, h - pad.bottom);
      apts.forEach((pt, i) => {
        if (i === 0) ctx.lineTo(pt.x, pt.y);
        else { const cp = (apts[i - 1].x + pt.x) / 2; ctx.bezierCurveTo(cp, apts[i - 1].y, cp, pt.y, pt.x, pt.y); }
      });
      ctx.lineTo(apts[apts.length - 1].x, h - pad.bottom);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Glow line
      ctx.beginPath();
      apts.forEach((pt, i) => { if (i === 0) ctx.moveTo(pt.x, pt.y); else { const cp = (apts[i - 1].x + pt.x) / 2; ctx.bezierCurveTo(cp, apts[i - 1].y, cp, pt.y, pt.x, pt.y); } });
      ctx.strokeStyle = `rgba(0,207,255,${0.1 * e})`; ctx.lineWidth = 10; ctx.stroke();

      // Main line
      ctx.beginPath();
      apts.forEach((pt, i) => { if (i === 0) ctx.moveTo(pt.x, pt.y); else { const cp = (apts[i - 1].x + pt.x) / 2; ctx.bezierCurveTo(cp, apts[i - 1].y, cp, pt.y, pt.x, pt.y); } });
      ctx.strokeStyle = '#00CFFF'; ctx.lineWidth = 2; ctx.stroke();

      // Dots
      if (p > 0.4) {
        const df = ease(Math.min((p - 0.4) / 0.6, 1));
        apts.forEach((pt) => {
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2); ctx.fillStyle = `rgba(0,207,255,${0.08 * df})`; ctx.fill();
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 3.5, 0, Math.PI * 2); ctx.fillStyle = `rgba(0,207,255,${0.6 * df})`; ctx.fill();
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 1.5, 0, Math.PI * 2); ctx.fillStyle = `rgba(255,255,255,${df})`; ctx.fill();
        });
        ctx.font = '700 9px Inter, sans-serif'; ctx.textAlign = 'center';
        const pk = apts.reduce((m, pt, i) => pt.y < apts[m].y ? i : m, 0);
        ctx.fillStyle = `rgba(255,82,82,${df})`; ctx.fillText(apts[pk].value, apts[pk].x, apts[pk].y - 14);
        const lw = apts.reduce((m, pt, i) => pt.y > apts[m].y ? i : m, 0);
        ctx.fillStyle = `rgba(0,230,118,${df})`; ctx.fillText(apts[lw].value, apts[lw].x, apts[lw].y - 14);
      }
      if (p < 1) requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }, []);

  return (
    <div className="h-[180px] relative mb-3.5">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}

const infoCards = [
  { icon: Wind, color: '#00E676', bg: 'rgba(0,230,118,0.08)', title: 'Ventilation Index', desc: 'High air turnover rates expected this weekend. Ideal for outdoor activity.' },
  { icon: Sun, color: '#FFEA00', bg: 'rgba(255,234,0,0.08)', title: 'UV Radiation', desc: 'Moderate UV levels today. AI forecasted during peak AQI clarity windows.' },
  { icon: AlertTriangle, color: '#FF5252', bg: 'rgba(255,82,82,0.08)', title: 'Pollutant Alert', desc: 'Brief spike in Ozone expected Friday evening due to stagnant thermal layers.' },
];

export default function Forecast({ direction }) {
  return (
    <ScreenWrapper direction={direction}>
      <motion.div variants={stagger} initial="initial" animate="animate">
        <motion.div variants={fadeUp} className="pt-4 pb-6">
          <span className="text-[9px] tracking-[3px] text-text-dim font-bold">ATMOSPHERIC INTELLIGENCE // SYSTEM 0.1</span>
          <h1 className="text-[34px] font-black leading-[1.08] mt-2.5 -tracking-[1.2px] bg-gradient-to-b from-text-primary to-text-primary/65 bg-clip-text text-transparent">
            5-DAY<br />FORECAST
          </h1>
          <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
            <span className="text-[9px] tracking-[2.5px] text-text-dim font-bold w-full">OPTIMAL CONDITIONS PREDICTED</span>
            <span className="text-2xl font-black -tracking-[0.5px]">SATURDAY</span>
            <span className="text-sm text-accent-green font-bold tracking-[1px]" style={{ textShadow: '0 0 10px rgba(0,230,118,0.2)' }}>AQI 22</span>
          </div>
        </motion.div>

        {/* Chart */}
        <motion.div variants={fadeUp} className="rounded-[28px] p-6 border border-border-subtle mb-4 backdrop-blur-sm"
          style={{ background: 'linear-gradient(165deg, rgba(15,33,55,1) 0%, rgba(11,24,41,0.9) 100%)', boxShadow: '0 4px 24px rgba(0,0,0,0.25)' }}>
          <div className="flex items-center justify-between mb-2.5 flex-wrap gap-2">
            <h3 className="text-[13px] font-bold tracking-[1.5px]">AQI PROJECTION TREND</h3>
            <div className="flex gap-0.5 bg-deep/60 rounded-lg p-[3px] border border-border-subtle">
              <button className="text-[9px] tracking-[1px] font-bold py-[7px] px-3.5 rounded-md bg-gradient-to-r from-accent-cyan/10 to-accent-cyan/5 text-accent-cyan shadow-[0_0_8px_rgba(0,207,255,0.1)]">REAL-TIME</button>
              <button className="text-[9px] tracking-[1px] font-bold py-[7px] px-3.5 rounded-md text-text-dim transition-colors hover:text-text-secondary">FORECAST</button>
            </div>
          </div>
          <p className="text-[11px] text-text-secondary leading-[1.5] mb-4">Predictive Modelling<br />Based on meteorological particulates</p>
          <ForecastChart />
          <div className="flex justify-between text-[9px] tracking-[1px] text-text-dim font-semibold">
            <span>WED 24</span><span>THU 25</span><span>FRI 26</span>
            <span className="text-accent-green" style={{ textShadow: '0 0 8px rgba(0,230,118,0.2)' }}>SAT 27 (PEAK)</span>
            <span>SUN 28</span>
          </div>
        </motion.div>

        {/* PM2.5 Metric */}
        <motion.div variants={fadeUp} className="rounded-[28px] p-6 border border-border-subtle mb-4 backdrop-blur-sm"
          style={{ background: 'linear-gradient(165deg, rgba(15,33,55,1) 0%, rgba(11,24,41,0.9) 100%)', boxShadow: '0 4px 24px rgba(0,0,0,0.25)' }}>
          <div className="mb-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00CFFF" strokeWidth="2"><circle cx="12" cy="12" r="3" /><circle cx="12" cy="12" r="8" strokeDasharray="4 4" /></svg>
          </div>
          <h3 className="text-[10px] tracking-[3px] text-text-dim font-bold mb-2.5">PM2.5 CONCENTRATION</h3>
          <div className="flex items-baseline gap-1.5 mb-2.5">
            <span className="text-[38px] font-black -tracking-[1.5px]">12.4</span>
            <span className="text-sm text-text-secondary">μg/m³</span>
          </div>
          <p className="text-xs text-text-secondary leading-[1.6]">Particles are within acceptable range for 84% of the simulated forecast period.</p>
        </motion.div>

        {/* Info Cards */}
        <motion.div variants={fadeUp} className="flex flex-col gap-3 mb-4">
          {infoCards.map((c) => (
            <motion.div key={c.title}
              className="rounded-2xl p-6 border border-border-subtle text-center"
              style={{ background: 'linear-gradient(160deg, rgba(15,33,55,1) 0%, rgba(11,24,41,0.9) 100%)', boxShadow: '0 4px 24px rgba(0,0,0,0.25)' }}
              whileHover={{ y: -4, boxShadow: '0 12px 48px rgba(0,0,0,0.4)', borderColor: 'rgba(255,255,255,0.08)' }}
            >
              <div className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center mx-auto mb-3.5"
                style={{ background: c.bg, boxShadow: `0 0 16px ${c.bg}` }}>
                <c.icon size={24} color={c.color} />
              </div>
              <h4 className="text-[15px] font-bold mb-2">{c.title}</h4>
              <p className="text-xs text-text-secondary leading-[1.6]">{c.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Sensor Status */}
        <motion.div variants={fadeUp} className="text-center py-6 text-text-dim text-[9px] tracking-[2px] font-semibold">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-green mr-1.5 animate-pulse shadow-[0_0_8px_rgba(0,230,118,0.4)]" />
          SENSOR ARRAY // ACS-18
          <br />
          <span className="text-[9px] opacity-50">Monitoring Sector P1 – Mode 0x82 FS</span>
        </motion.div>
      </motion.div>
    </ScreenWrapper>
  );
}
