import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, Tooltip, CartesianGrid, ZAxis, Cell } from 'recharts';
import { inequalityRegions } from '../../data/datasets';

const remoteShade = {
  1: '#ff7a2e',
  2: '#ffd23f',
  3: '#9fe5c8',
  4: '#1e5fc7',
  5: '#ff8fab',
};

const remoteLabels = {
  1: 'Major city', 2: 'Inner regional', 3: 'Outer regional', 4: 'Remote', 5: 'Very remote',
};

export default function InequalityChart() {
  const data = inequalityRegions.map((r) => ({ ...r, color: remoteShade[r.remoteness] }));

  return (
    <div>
      <div className="eyebrow mb-3">GP access × hospital distance × life expectancy</div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 8, right: 16, left: -10, bottom: 8 }}>
            <CartesianGrid strokeDasharray="2 4" stroke="#f0e8d6" />
            <XAxis type="number" dataKey="gpAccess" axisLine={false} tickLine={false} />
            <YAxis type="number" dataKey="hospitalDist" axisLine={false} tickLine={false} />
            <ZAxis type="number" dataKey="lifeExp" range={[100, 700]} />
            <Tooltip
              cursor={{ stroke: '#ff7a2e', strokeDasharray: '3 3', strokeWidth: 1 }}
              content={({ payload }) => {
                if (!payload || !payload.length) return null;
                const p = payload[0].payload;
                return (
                  <div className="bg-paper border-2 border-ink p-3 text-xs rounded-xl shadow-card">
                    <div className="font-bold mb-1.5">{p.region}</div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                      <span className="text-ink-mute">GP access</span><span>{p.gpAccess}%</span>
                      <span className="text-ink-mute">Hospital</span><span>{p.hospitalDist} km</span>
                      <span className="text-ink-mute">Life exp</span><span className="text-orange font-bold">{p.lifeExp} y</span>
                      <span className="text-ink-mute">Type</span><span>{remoteLabels[p.remoteness]}</span>
                    </div>
                  </div>
                );
              }}
            />
            <Scatter data={data}>
              {data.map((d, i) => (
                <Cell key={i} fill={d.color} stroke="#1a1612" strokeWidth={1.5} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
        {Object.entries(remoteLabels).map(([k, v]) => (
          <div key={k} className="text-xs flex items-center gap-2 text-ink-dim font-medium">
            <span className="w-3 h-3 rounded-full border-2 border-ink" style={{ background: remoteShade[k] }} />
            {v}
          </div>
        ))}
      </div>
    </div>
  );
}
