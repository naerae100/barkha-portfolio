import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
} from 'recharts';
import { checkoutFunnel, abandonReasons } from '../../data/datasets';

const colors = ['#ff7a2e', '#ffd23f', '#9fe5c8', '#1e5fc7', '#ff8fab', '#3e2f5b'];

export default function EcommerceChart() {
  const [device, setDevice] = useState('both');
  const max = checkoutFunnel[0].users;

  const reasonData = abandonReasons.map((r) => {
    if (device === 'mobile') return { reason: r.reason, value: r.mobile };
    if (device === 'desktop') return { reason: r.reason, value: r.desktop };
    return { reason: r.reason, value: Math.round((r.mobile + r.desktop) / 2) };
  });

  return (
    <div>
      <div className="eyebrow mb-4">Checkout funnel · drop-off at each stage</div>
      <div className="space-y-3">
        {checkoutFunnel.map((stage, i) => {
          const width = (stage.users / max) * 100;
          const prev = i > 0 ? checkoutFunnel[i - 1].users : null;
          const drop = prev ? Math.round(((prev - stage.users) / prev) * 100) : null;
          return (
            <motion.div
              key={stage.stage}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <div className="flex items-baseline justify-between text-xs mb-1.5">
                <span className="text-ink font-semibold">{stage.stage}</span>
                <span className="font-mono text-ink-dim">
                  {stage.users.toLocaleString()}
                  {drop !== null && <span className="ml-3 text-orange font-bold">−{drop}%</span>}
                </span>
              </div>
              <div className="h-9 bg-cream2 rounded-full border-2 border-ink overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${width}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.0, delay: i * 0.06 + 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full"
                  style={{ background: colors[i] }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 pt-4 border-t-2 border-ink/10">
        <div>
          <div className="eyebrow mb-1">Conversion rate</div>
          <div className="text-3xl font-bold tabular-nums">
            {Math.round((checkoutFunnel.at(-1).users / checkoutFunnel[0].users) * 100)}%
          </div>
        </div>
        <div>
          <div className="eyebrow mb-1">Biggest leak</div>
          <div className="text-3xl font-bold tabular-nums text-orange">58%</div>
          <div className="text-[10px] text-ink-mute mt-0.5">Browse → Cart</div>
        </div>
      </div>

      {/* Abandonment reasons with device toggle */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <div className="eyebrow">Top abandonment reasons</div>
          <div className="flex gap-1 p-1 bg-cream2 rounded-full border-2 border-ink">
            {['both', 'mobile', 'desktop'].map((d) => (
              <button
                key={d}
                onClick={() => setDevice(d)}
                className={`text-xs px-3 py-1 rounded-full transition-all font-semibold capitalize ${
                  device === d ? 'bg-orange text-ink' : 'text-ink-dim hover:text-ink'
                }`}
              >
                {d === 'both' ? 'All' : d}
              </button>
            ))}
          </div>
        </div>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={reasonData} layout="vertical" margin={{ top: 4, right: 16, left: 4, bottom: 0 }}>
              <CartesianGrid horizontal={false} strokeDasharray="2 4" stroke="#f0e8d6" />
              <XAxis type="number" axisLine={false} tickLine={false} unit="%" />
              <YAxis type="category" dataKey="reason" axisLine={false} tickLine={false} width={160} fontSize={10} />
              <Tooltip />
              <Bar dataKey="value" radius={[0, 6, 6, 0]} fill="#ff7a2e" name="% of abandonments" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
