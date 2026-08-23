import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts';
import { delayCauses, onTimeTrend } from '../../data/datasets';

const barColors = ['#ff7a2e', '#1e5fc7', '#ffd23f', '#9fe5c8', '#ff8fab', '#3e2f5b'];

export default function SupplyChainChart() {
  const [selected, setSelected] = useState(null);
  const max = Math.max(...delayCauses.map((d) => d.pct));

  return (
    <div>
      <div className="eyebrow mb-4">Root causes of delivery delays · click for detail</div>
      <div className="space-y-2.5">
        {delayCauses.map((d, i) => (
          <motion.button
            key={d.cause}
            onClick={() => setSelected(selected === i ? null : i)}
            className="w-full text-left"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <div className="flex items-baseline justify-between text-xs mb-1">
              <span className={`font-semibold transition-colors ${selected === i ? 'text-orange' : 'text-ink'}`}>
                {d.cause}
              </span>
              <span className="font-mono text-ink-dim font-bold">{d.pct}%</span>
            </div>
            <div className="h-7 bg-cream2 rounded-full border-2 border-ink overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${(d.pct / max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.05 + 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full transition-colors"
                style={{ background: selected === i ? '#ff7a2e' : barColors[i] }}
              />
            </div>
          </motion.button>
        ))}
      </div>

      {/* Detail annotation panel */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 overflow-hidden"
          >
            <div className="bg-paper border-2 border-ink rounded-2xl p-4 text-sm text-ink-dim leading-relaxed">
              <span className="font-semibold text-ink">{delayCauses[selected].cause}:</span>{' '}
              {delayCauses[selected].detail}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* On-time delivery trend */}
      <div className="eyebrow mt-8 mb-3">On-time delivery rate · 12-month trend</div>
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={onTimeTrend} margin={{ top: 4, right: 8, left: -28, bottom: 0 }}>
            <defs>
              <linearGradient id="otGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9fe5c8" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#9fe5c8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="2 4" stroke="#f0e8d6" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={10} />
            <YAxis axisLine={false} tickLine={false} domain={[70, 95]} unit="%" />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="rate"
              stroke="#1e5fc7"
              strokeWidth={2.5}
              fill="url(#otGrad)"
              name="On-time %"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 pt-4 border-t-2 border-ink/10">
        <div>
          <div className="eyebrow mb-1">Start</div>
          <div className="text-3xl font-bold tabular-nums">78.2%</div>
        </div>
        <div>
          <div className="eyebrow mb-1">Current</div>
          <div className="text-3xl font-bold tabular-nums text-blue">91.3%</div>
        </div>
      </div>
    </div>
  );
}
