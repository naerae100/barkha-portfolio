import { useState } from 'react';
import {
  ResponsiveContainer, ComposedChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine,
} from 'recharts';
import { revenueData, scenarioKPIs } from '../../data/datasets';

export default function FinanceChart() {
  const [scenario, setScenario] = useState('base');
  const kpi = scenarioKPIs[scenario];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="eyebrow">Quarterly revenue forecast ($K)</div>
        <div className="flex gap-1 p-1 bg-cream2 rounded-full border-2 border-ink">
          {Object.entries(scenarioKPIs).map(([key, s]) => (
            <button
              key={key}
              onClick={() => setScenario(key)}
              className={`text-xs px-3 py-1.5 rounded-full transition-all font-semibold ${
                scenario === key ? '' : 'text-ink-dim hover:text-ink'
              }`}
              style={
                scenario === key
                  ? { background: s.color, color: key === 'base' ? '#fcf6ec' : '#1a1612' }
                  : {}
              }
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI tiles */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        {[
          { label: 'Projected Revenue', value: kpi.revenue },
          { label: 'YoY Growth', value: kpi.growth },
          { label: 'Operating Margin', value: kpi.margin },
        ].map((m) => (
          <div
            key={m.label}
            className="border-2 border-ink rounded-2xl p-3 text-center"
            style={{ background: '#fcf6ec' }}
          >
            <div className="text-base font-bold tabular-nums">{m.value}</div>
            <div className="text-[10px] text-ink-mute mt-1 leading-tight">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={revenueData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="2 4" stroke="#f0e8d6" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} interval={2} fontSize={10} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip />
            <ReferenceLine
              x="Jan 25"
              stroke="#8a8478"
              strokeDasharray="3 3"
              label={{
                value: 'forecast →',
                fill: '#8a8478',
                fontSize: 10,
                position: 'top',
                fontWeight: 600,
              }}
            />
            {/* Actual revenue — solid line */}
            <Line
              type="monotone"
              dataKey="actual"
              stroke="#1a1612"
              strokeWidth={2.5}
              dot={false}
              name="Actual"
            />
            {/* Bear scenario */}
            <Line
              type="monotone"
              dataKey="bear"
              stroke="#ff8fab"
              strokeWidth={scenario === 'bear' ? 2.5 : 1}
              strokeDasharray="4 3"
              dot={
                scenario === 'bear'
                  ? { r: 3, fill: '#ff8fab', stroke: '#1a1612', strokeWidth: 1.5 }
                  : false
              }
              strokeOpacity={scenario === 'bear' ? 1 : 0.25}
              name="Bear"
            />
            {/* Base scenario */}
            <Line
              type="monotone"
              dataKey="base"
              stroke="#1e5fc7"
              strokeWidth={scenario === 'base' ? 2.5 : 1}
              strokeDasharray="4 3"
              dot={
                scenario === 'base'
                  ? { r: 3, fill: '#1e5fc7', stroke: '#1a1612', strokeWidth: 1.5 }
                  : false
              }
              strokeOpacity={scenario === 'base' ? 1 : 0.25}
              name="Base"
            />
            {/* Bull scenario */}
            <Line
              type="monotone"
              dataKey="bull"
              stroke="#9fe5c8"
              strokeWidth={scenario === 'bull' ? 2.5 : 1}
              strokeDasharray="4 3"
              dot={
                scenario === 'bull'
                  ? { r: 3, fill: '#9fe5c8', stroke: '#1a1612', strokeWidth: 1.5 }
                  : false
              }
              strokeOpacity={scenario === 'bull' ? 1 : 0.25}
              name="Bull"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex items-center gap-6 text-xs text-ink-dim">
        <span className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-ink" />Actual
        </span>
        <span className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm" style={{ background: '#ff8fab' }} />Bear
        </span>
        <span className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-blue" />Base
        </span>
        <span className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-mint" />Bull
        </span>
      </div>
    </div>
  );
}
