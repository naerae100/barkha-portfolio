// Reusable marquee text band — used as a section divider with personality
export default function Marquee({ items, reverse = false, className = '' }) {
  const Sep = () => (
    <span className="text-lime spin-slow inline-block text-3xl md:text-5xl font-light shrink-0">
      ✦
    </span>
  );
  const set = (
    <div className="flex items-center gap-12 md:gap-16 shrink-0 pr-12 md:pr-16">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-12 md:gap-16 shrink-0">
          <span className="font-serif italic text-4xl md:text-6xl lg:text-7xl text-ink leading-none whitespace-nowrap">
            {item}
          </span>
          <Sep />
        </span>
      ))}
    </div>
  );

  return (
    <div className={`relative overflow-hidden border-y border-line py-8 md:py-12 ${className}`}>
      <div className={reverse ? 'marquee-track-rev' : 'marquee-track'}>
        {set}
        {set}
      </div>
    </div>
  );
}
