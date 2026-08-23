import { useEffect } from 'react';
import { useMotionValue, useTransform } from 'framer-motion';

// Returns normalized mouse position (-1 to 1) for parallax effects
export function useMousePosition() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    const handle = (e) => {
      x.set((e.clientX / window.innerWidth) * 2 - 1);
      y.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', handle);
    return () => window.removeEventListener('mousemove', handle);
  }, [x, y]);

  return { x, y };
}

// Mouse tilt for cards — returns props to spread on the card
export function useTilt(strength = 8) {
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const rotateX = useTransform(tiltX, val => val);
  const rotateY = useTransform(tiltY, val => val);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPos = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const yPos = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    tiltX.set(-yPos * strength);
    tiltY.set(xPos * strength);
  };

  const reset = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return {
    style: {
      rotateX,
      rotateY,
      transformPerspective: 1000,
      transformStyle: 'preserve-3d',
    },
    onMouseMove: handleMove,
    onMouseLeave: reset,
  };
}
