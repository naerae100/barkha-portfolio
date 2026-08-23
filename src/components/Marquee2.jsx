// Two-row marquee with different speeds and directions for visual rhythm
const ROW1 = ['Build dashboards ✦', 'Ship ML models ✦', 'Tell stories with data ✦', 'Make insight inevitable ✦'];
const ROW2 = ['E-Commerce ✦', 'Marketing ✦', 'Healthcare ✦', 'Finance ✦', 'Supply Chain ✦', 'SaaS / Product ✦'];

const Track = ({ items, className = '' }) => (
  <div className={`flex items-center gap-12 shrink-0 pr-12 ${className}`}>
    {items.map((s) => (
      <span key={s} className="text-3xl md:text-5xl font-bold text-ink shrink-0">
        {s}
      </span>
    ))}
  </div>
);

export default function Marquee2() {
  return (
    <div className="relative py-10 md:py-14 overflow-hidden bg-cream2 border-y-2 border-ink">
      {/* Row 1 — left to right */}
      <div className="marquee-track mb-5" style={{ animationDuration: '50s' }}>
        <Track items={ROW1} />
        <Track items={ROW1} />
      </div>
      {/* Row 2 — right to left */}
      <div className="marquee-track" style={{ animationDuration: '38s', animationDirection: 'reverse' }}>
        <Track items={ROW2} className="text-orange" />
        <Track items={ROW2} className="text-orange" />
      </div>
    </div>
  );
}
