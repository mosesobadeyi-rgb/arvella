import { useCallback, useRef } from 'react';
import { gsap } from 'gsap';

/**
 * Smoothly animates `--lx` and `--ly` CSS variables on the target element
 * using GSAP physics deceleration so radial light gradients glide with inertia.
 */
export function useMouseLight() {
  const activeTargetRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));

    activeTargetRef.current = el;
    gsap.to(el, {
      '--lx': `${x.toFixed(1)}%`,
      '--ly': `${y.toFixed(1)}%`,
      duration: 0.5,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  }, []);

  return handleMouseMove;
}
