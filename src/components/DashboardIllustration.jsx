import { motion } from 'framer-motion';
import { useTilt } from '../lib/useMouse';

// Animated SVG-like dashboard mockup — gives the hero a real "data product" centerpiece
export default function DashboardIllustration() {
  const tilt = useTilt(6);

  return (
    <div className="relative">
      {/* Main dashboard card */}
      <motion.div
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
        className="relative bg-paper border-2 border-ink rounded-3xl p-5 shadow-card"
        style={{ ...tilt.style, boxShadow: '8px 8px 0 0 #1a1612' }}
      >
        {/* Window header dots */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-pink border border-ink" />
            <span className="w-2.5 h-2.5 rounded-full bg-sun border border-ink" />
            <span className="w-2.5 h-2.5 rounded-full bg-mint border border-ink" />
          </div>
          <div className="text-[10px] font-mono text-ink-mute">dashboard.io</div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.4 }}
            className="bg-orange border-2 border-ink rounded-xl p-2.5"
          >
            <div className="text-[9px] font-mono opacity-70 mb-1">PATIENTS</div>
            <div className="text-base font-bold tabular-nums">4,210</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.4 }}
            className="bg-mint border-2 border-ink rounded-xl p-2.5"
          >
            <div className="text-[9px] font-mono opacity-70 mb-1">ADHERENCE</div>
            <div className="text-base font-bold tabular-nums">82%</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.4 }}
            className="bg-sun border-2 border-ink rounded-xl p-2.5"
          >
            <div className="text-[9px] font-mono opacity-70 mb-1">AUC</div>
            <div className="text-base font-bold tabular-nums">0.84</div>
          </motion.div>
        </div>

        {/* Chart area — animated SVG line + bars */}
        <div className="bg-cream2 border-2 border-ink rounded-2xl p-3 mb-4 relative overflow-hidden h-44">
          <div className="text-[10px] font-mono text-ink-dim mb-2">PATIENT OUTCOMES · 28D</div>
          <svg viewBox="0 0 240 120" className="w-full h-32">
            <defs>
              <linearGradient id="dashGrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#ff7a2e" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#ff7a2e" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Grid */}
            {[20, 40, 60, 80, 100].map((y) => (
              <line key={y} x1="0" y1={y} x2="240" y2={y} stroke="#e8e0cf" strokeDasharray="2 3" />
            ))}

            {/* Area under line */}
            <motion.path
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.6, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
              d="M 0 90 C 30 70, 60 80, 90 60 S 150 30, 180 40 S 220 20, 240 25 L 240 120 L 0 120 Z"
              fill="url(#dashGrad)"
            />

            {/* Line */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
              d="M 0 90 C 30 70, 60 80, 90 60 S 150 30, 180 40 S 220 20, 240 25"
              fill="none"
              stroke="#ff7a2e"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Dots on line */}
            {[
              [0, 90], [60, 80], [120, 50], [180, 40], [240, 25],
            ].map(([x, y], i) => (
              <motion.circle
                key={i}
                cx={x}
                cy={y}
                r="3"
                fill="#1a1612"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.7 + i * 0.08, duration: 0.3 }}
              />
            ))}
          </svg>
        </div>

        {/* Bar chart strip */}
        <div className="flex items-end justify-between gap-1.5 h-12 mb-2">
          {[40, 70, 55, 85, 65, 95, 75, 90, 60, 80].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 1.4 + i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 rounded-t-md border-2 border-ink"
              style={{ background: i === 5 || i === 7 ? '#1e5fc7' : '#9fe5c8' }}
            />
          ))}
        </div>
        <div className="flex items-center justify-between text-[9px] font-mono text-ink-mute">
          <span>WEEK 1</span>
          <span>WEEK 4</span>
        </div>
      </motion.div>

      {/* Floating mini stat card */}
      <motion.div
        initial={{ opacity: 0, x: -10, y: -10, scale: 0.8, rotate: -10 }}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: -8 }}
        transition={{ delay: 1.4, duration: 0.6, type: 'spring' }}
        className="absolute -top-6 -left-8 bg-blue text-cream border-2 border-ink rounded-2xl p-3 shadow-chunky"
        style={{ boxShadow: '4px 4px 0 0 #1a1612' }}
      >
        <div className="text-[9px] font-mono opacity-80 mb-1">↑ TRENDING</div>
        <div className="text-lg font-bold leading-none tabular-nums">+12.4%</div>
      </motion.div>

      {/* Floating mini badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0, rotate: 20 }}
        animate={{ opacity: 1, scale: 1, rotate: 12 }}
        transition={{ delay: 1.6, duration: 0.6, type: 'spring' }}
        className="absolute -bottom-4 -right-6 bg-sun border-2 border-ink rounded-full px-4 py-2 shadow-chunky font-bold text-sm"
        style={{ boxShadow: '4px 4px 0 0 #1a1612' }}
      >
        Live
      </motion.div>
    </div>
  );
}
