import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 50, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 50, mass: 0.4 });
  const [variant, setVariant] = useState('default'); // default | hover | view
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: fine)').matches) setEnabled(true);
    else return;

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target;
      if (!(target instanceof Element)) return;
      const hover = target.closest('a, button, [data-cursor="hover"], input, textarea, label');
      const view = target.closest('[data-cursor="view"]');
      if (view) setVariant('view');
      else if (hover) setVariant('hover');
      else setVariant('default');
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [x, y]);

  if (!enabled) return null;

  const sizes = {
    default: { w: 8, h: 8, ring: 32, label: '' },
    hover:   { w: 0, h: 0, ring: 56, label: '' },
    view:    { w: 0, h: 0, ring: 90, label: 'View' },
  };
  const s = sizes[variant];

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[100] mix-blend-difference"
        style={{ x: sx, y: sy }}
      >
        <motion.div
          animate={{ width: s.ring, height: s.ring }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          style={{ x: '-50%', y: '-50%' }}
          className="border border-ink rounded-full flex items-center justify-center"
        >
          {s.label && (
            <span className="eyebrow text-ink text-[10px]">{s.label}</span>
          )}
        </motion.div>
      </motion.div>

      {/* Inner dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[101] mix-blend-difference"
        style={{ x, y }}
      >
        <motion.div
          animate={{ width: s.w, height: s.h }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          style={{ x: '-50%', y: '-50%' }}
          className="bg-ink rounded-full"
        />
      </motion.div>
    </>
  );
}
