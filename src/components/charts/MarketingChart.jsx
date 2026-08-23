import { useState } from 'react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  Cell, ReferenceLine, ComposedChart, Line, Legend,
} from 'recharts';
import { channelROAS, marketingTrend } from '../../data/datasets';

export default function MarketingChart() {
  const [active, setActive] = useState(channelROAS.map((c) => c.channel));
  const toggle = (ch) =>
    setActive((prev) => (prev.includes(ch) ? prev.filter((x) => x !== ch) : [...prev, ch]));

  const filteredData = channelROAS.filter((c) => active.includes(c.channel));
  const totalSpend = filteredData.reduce((s, c) => s + c.spend, 0);
  const totalRevenue = filteredData.reduce((s, c) => s + c.revenue, 0);
  const blendedROAS = totalSpend ? (totalRevenue / totalSpend).toFixed(2) : '—';

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="eyebrow">ROAS by channel</div>
        <div className="text-sm font-bold">
          Blended: <span className="text-orange">{blendedROAS}x</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {channelROAS.map((c) => {
          const on = active.includes(c.channel);
          return (
            <button
              key={c.channel}
              onClick={() => toggle(c.channel)}
              className={`text-xs px-3 py-1.5 rounded-full border-2 border-ink transition-all font-semibold ${
                on ? 'bg-ink text-cream' : 'bg-transparent text-ink-dim'
              }`}
            >
              {c.channel}
            </button>
          );
        })}
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={filteredData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="2 4" stroke="#f0e8d6" vertical={false} />
            <XAxis dataKey="channel" axisLine={false} tickLine={false} fontSize={11} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip
              content={({ payload }) => {
                if (!payload || !payload.length) return null;
                const d = payload[0].payload;
                return (
                  <div className="bg-paper border-2 border-ink p-3 text-xs rounded-xl shadow-card">
                    <div className="font-bold mb-1.5">{d.channel}</div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                      <span className="text-ink-mute">Spend</span><span>${d.spend}K</span>
                      <span className="text-ink-mute">Revenue</span><span>${d.revenue}K</span>
                      <span className="text-ink-mute">Conversions</span><span>{d.conversions.toLocaleString()}</span>
                      <span className="text-ink-mute">ROAS</span>
                      <span className={`font-bold ${d.roas >= 1 ? 'text-blue' : 'text-orange'}`}>{d.roas}x</span>
                    </div>
                  </div>
                );
              }}
            />
            <ReferenceLine
              y={1}
              stroke="#ff7a2e"
              strokeDasharray="4 3"
              strokeWidth={2}
              label={{ value: '1x break-even', fill: '#ff7a2e', fontSize: 10, position: 'right', fontWeight: 600 }}
            />
            <Bar dataKey="roas" radius={[6, 6, 0, 0]} name="ROAS">
              {filteredData.map((d, i) => (
                <Cell key={i} fill={d.roas >= 1 ? '#1e5fc7' : '#ff7a2e'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex items-center gap-6 text-xs text-ink-dim">
        <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-sm bg-blue" />Above break-even</span>
        <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-sm bg-orange" />Below break-even</span>
      </div>

      <div className="eyebrow mt-8 mb-3">Monthly spend ($K) vs conversions</div>
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={marketingTrend} margin={{ top: 4, right: 8, left: -28, bottom: 0 }}>
            <CartesianGrid strokeDasharray="2 4" stroke="#f0e8d6" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={10} />
            <YAxis yAxisId="left" axisLine={false} tickLine={false} />
            <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar yAxisId="left" dataKey="spend" fill="#ffd23f" radius={[4, 4, 0, 0]} name="Spend ($K)" />
            <Line yAxisId="right" type="monotone" dataKey="conversions" stroke="#1e5fc7" strokeWidth={2.5} dot={false} name="Conversions" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
