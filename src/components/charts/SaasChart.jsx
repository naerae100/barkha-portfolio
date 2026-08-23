import { useState } from 'react';
import { motion } from 'framer-motion';
import { userJourney, journeyTiming } from '../../data/datasets';

const colors = ['#ff7a2e', '#ffd23f', '#9fe5c8', '#1e5fc7', '#ff8fab'];

export default function SaasChart() {
  const [activeStage, setActiveStage] = useState(null);
  const max = userJourney[0].users;

  return (
    <div>
      <div className="eyebrow mb-4">User journey · click a stage for timing detail</div>
      <div className="space-y-3">
        {userJourney.map((stage, i) => {
          const width = (stage.users / max) * 100;
          const prev = i > 0 ? userJourney[i - 1].users : null;
          const drop = prev ? Math.round(((prev - stage.users) / prev) * 100) : null;
          const isActive = activeStage === i;

          return (
            <motion.button
              key={stage.stage}
              onClick={() => setActiveStage(isActive ? null : i)}
              className="w-full text-left"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <div className="flex items-baseline justify-between text-xs mb-1.5">
                <span className={`font-semibold transition-colors ${isActive ? 'text-orange' : 'text-ink'}`}>
                  {stage.stage}
                </span>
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
                  className="h-full rounded-full transition-colors"
                  style={{ background: isActive ? '#ff7a2e' : colors[i] }}
                />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Summary stats */}
      <div className="mt-6 grid grid-cols-2 gap-3 pt-4 border-t-2 border-ink/10">
        <div>
          <div className="eyebrow mb-1">End-to-end conversion</div>
          <div className="text-3xl font-bold tabular-nums">
            {Math.round((userJourney.at(-1).users / userJourney[0].users) * 100)}%
          </div>
        </div>
        <div>
          <div className="eyebrow mb-1">Biggest drop-off</div>
          <div className="text-3xl font-bold tabular-nums text-orange">34%</div>
          <div className="text-[10px] text-ink-mute mt-0.5">Onboarding → First Action</div>
        </div>
      </div>

      {/* Time-to-complete metrics */}
      <div className="eyebrow mt-8 mb-4">Median time between steps</div>
      {activeStage !== null && activeStage > 0 ? (
        <motion.div
          key={activeStage}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-paper border-2 border-ink rounded-2xl p-5"
        >
          <div className="text-sm font-semibold text-ink mb-3">
            {journeyTiming[activeStage - 1].step}
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <div className="text-[10px] text-ink-mute mb-1 font-mono">P25 (fast)</div>
              <div className="text-lg font-bold tabular-nums">
                {journeyTiming[activeStage - 1].p25}
              </div>
              <div className="text-[10px] text-ink-dim">{journeyTiming[activeStage - 1].unit}</div>
            </div>
            <div className="text-center border-x-2 border-ink/10">
              <div className="text-[10px] text-orange mb-1 font-mono font-bold">MEDIAN</div>
              <div className="text-2xl font-bold tabular-nums text-orange">
                {journeyTiming[activeStage - 1].median}
              </div>
              <div className="text-[10px] text-ink-dim">{journeyTiming[activeStage - 1].unit}</div>
            </div>
            <div className="text-center">
              <div className="text-[10px] text-ink-mute mb-1 font-mono">P75 (slow)</div>
              <div className="text-lg font-bold tabular-nums">
                {journeyTiming[activeStage - 1].p75}
              </div>
              <div className="text-[10px] text-ink-dim">{journeyTiming[activeStage - 1].unit}</div>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {journeyTiming.map((t, i) => (
            <motion.div
              key={t.step}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-paper/50 border-2 border-ink rounded-2xl p-3"
            >
              <div className="text-[10px] text-ink-mute leading-tight mb-2 font-medium">{t.step}</div>
              <div className="text-xl font-bold tabular-nums">
                {t.median}{' '}
                <span className="text-sm font-medium text-ink-dim">{t.unit}</span>
              </div>
              <div className="text-[9px] text-ink-mute mt-1 font-mono">
                P25: {t.p25} · P75: {t.p75}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
