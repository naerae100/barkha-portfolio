import { useRef } from 'react';

// Wraps any card with a mouse-tracking spotlight glow.
// Children should use the .card class for the border/background.
export default function Spotlight({ children, className = '', as = 'div' }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const Tag = as;
  return (
    <Tag ref={ref} onMouseMove={handleMove} className={`spotlight ${className}`}>
      {children}
    </Tag>
  );
}
