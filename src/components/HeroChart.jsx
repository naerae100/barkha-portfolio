import { useEffect, useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

function generateSeries(seed, length = 28) {
  let value = 50 + seed * 7;
  const out = [];
  for (let i = 0; i < length; i++) {
    value += (Math.sin(i / 3 + seed) * 4) + ((Math.random() - 0.5) * 3);
    out.push({
      i,
      a: Math.max(20, Math.min(95, value)),
      b: Math.max(20, Math.min(95, value - 8 + Math.sin(i / 2) * 4)),
    });
  }
  return out;
}

export default function HeroChart() {
  const [seed, setSeed] = useState(0);
  const [data, setData] = useState(() => generateSeries(0));
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setSeed((s) => s + 1);
      setPulse(true);
      setTimeout(() => setPulse(false), 600);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => { setData(generateSeries(seed)); }, [seed]);

  const lastA = data.at(-1)?.a || 0;
  const firstA = data[0]?.a || 0;
  const change = (((lastA - firstA) / firstA) * 100).toFixed(1);
  const isUp = change >= 0;

  return (
    <div className="surface p-5 md:p-6 relative overflow-hidden">
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="eyebrow mb-1.5">Live preview</div>
          <div className="text-sm md:text-base font-semibold tracking-tight">
            Patient outcomes
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-ink-mute">
          <span className={`w-1.5 h-1.5 rounded-full transition-colors ${pulse ? 'bg-lime' : 'bg-emerald-400'}`} />
          {pulse ? 'updating' : 'live'}
        </div>
      </div>

      <div className="flex items-baseline gap-3 mb-4">
        <div className="font-serif text-4xl md:text-5xl font-normal tracking-tight tabular-nums">
          {Math.round(lastA)}
          <span className="text-ink-mute text-2xl">.{Math.round((lastA % 1) * 10)}</span>
        </div>
        <div className={`text-xs font-mono ${isUp ? 'text-lime' : 'text-rose-400'}`}>
          {isUp ? '↑' : '↓'} {Math.abs(change)}%
        </div>
      </div>

      <div className="h-32 md:h-36 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="heroA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d4ff3d" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#d4ff3d" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="heroB" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f5f1e8" stopOpacity={0.18} />
                <stop offset="100%" stopColor="#f5f1e8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="2 4" stroke="rgba(245,241,232,0.04)" vertical={false} />
            <XAxis dataKey="i" hide />
            <YAxis hide domain={[0, 100]} />
            <Tooltip
              contentStyle={{ background: 'rgba(22,20,15,0.96)', border: '1px solid rgba(245,241,232,0.1)', borderRadius: 8, fontSize: 11 }}
              labelFormatter={(l) => `Day ${l + 1}`}
            />
            <Area type="monotone" dataKey="b" stroke="#f5f1e8" strokeOpacity={0.25} strokeWidth={1} fill="url(#heroB)" />
            <Area type="monotone" dataKey="a" stroke="#d4ff3d" strokeWidth={1.8} fill="url(#heroA)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-line">
        {[
          { label: 'Cohort', value: '4,210' },
          { label: 'Adherence', value: '82%' },
          { label: 'AUC',  value: '0.84' },
        ].map((m) => (
          <div key={m.label}>
            <div className="text-[10px] text-ink-mute mb-0.5">{m.label}</div>
            <div className="font-mono font-semibold text-xs md:text-sm tabular-nums">{m.value}</div>
          </div>
        ))}
      </div>

      <div className="absolute -top-16 -right-16 w-40 h-40 bg-lime/20 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
}
