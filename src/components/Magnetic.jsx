import { useRef, useState, cloneElement, Children } from 'react';

// Wraps a single child element. The child gently follows the cursor when
// the cursor is inside the wrapper's bounds — gives buttons a "magnetic" pull.
export default function Magnetic({ children, strength = 18 }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * strength;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * strength;
    setPos({ x, y });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const child = Children.only(children);
  const wrapped = cloneElement(child, {
    style: {
      ...child.props.style,
      transform: `translate(${pos.x}px, ${pos.y}px)`,
      transition: pos.x === 0 && pos.y === 0 ? 'transform 0.5s cubic-bezier(0.22,1,0.36,1)' : 'transform 0.15s cubic-bezier(0.22,1,0.36,1)',
    },
  });

  return (
    <span
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ display: 'inline-block' }}
    >
      {wrapped}
    </span>
  );
}
