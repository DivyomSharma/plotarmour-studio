'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';

const canUseCustomCursor = () => {
  if (typeof window === 'undefined') return false;

  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const hoverCapable = window.matchMedia('(hover: hover)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return finePointer && hoverCapable && !reducedMotion;
};

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: -120, y: -120 });
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const cursorTransition = useMemo(
    () => ({ type: 'spring' as const, stiffness: 120, damping: 22, mass: 0.55 }),
    [],
  );

  useEffect(() => {
    const updateCapability = () => setEnabled(canUseCustomCursor());

    updateCapability();
    window.addEventListener('resize', updateCapability);

    return () => window.removeEventListener('resize', updateCapability);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const updateMousePosition = (event: MouseEvent) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], [data-cursor-pill]');
      setIsHoveringInteractive(Boolean(interactive));
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) {
      document.body.style.cursor = 'auto';
      return undefined;
    }

    document.body.style.cursor = 'none';
    const style = document.createElement('style');
    style.innerHTML = '@media (pointer: fine) and (hover: hover) { * { cursor: none !important; } }';
    document.head.appendChild(style);

    return () => {
      document.body.style.cursor = 'auto';
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998] rounded-full border border-white/[0.12] bg-white/[0.055] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_14px_40px_rgba(0,0,0,0.18)] backdrop-blur-[22px]"
        animate={{
          x: mousePosition.x - (isHoveringInteractive ? 54 : 18),
          y: mousePosition.y - (isHoveringInteractive ? 26 : 18),
          width: isHoveringInteractive ? 108 : 36,
          height: isHoveringInteractive ? 52 : 36,
          opacity: isHoveringInteractive ? 0.82 : 0,
        }}
        transition={cursorTransition}
      />

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full bg-white/90 shadow-[0_0_16px_rgba(255,255,255,0.48)]"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          width: 8,
          height: 8,
          opacity: 1,
        }}
        transition={{ type: 'spring', stiffness: 280, damping: 28, mass: 0.35 }}
      />
    </>
  );
}
