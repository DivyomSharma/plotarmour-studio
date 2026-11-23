'use client';

import { useEffect, useRef, useState } from 'react';

const canUseCustomCursor = () => {
  if (typeof window === 'undefined') return false;

  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const hoverCapable = window.matchMedia('(hover: hover)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return finePointer && hoverCapable && !reducedMotion;
};

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, textarea, select, [data-cursor-pill]';

/** How far the ring closes on the dot each frame. 1 = locked, lower = softer trail. */
const RING_LERP = 0.35;

const DOT_SIZE = 8;
const RING_SIZE = 36;
const RING_SIZE_ACTIVE = 46;

/**
 * The dot is written straight from the pointer event, so it is 1:1 with the
 * physical mouse — no state, no spring, no frame of interpolation. Only the
 * ring is eased, and only enough to read as a separate object.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateCapability = () => setEnabled(canUseCustomCursor());

    updateCapability();
    window.addEventListener('resize', updateCapability);

    return () => window.removeEventListener('resize', updateCapability);
  }, []);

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

  useEffect(() => {
    if (!enabled) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    let pointerX = -200;
    let pointerY = -200;
    let ringX = -200;
    let ringY = -200;
    let ringSize = RING_SIZE;
    let interactive = false;
    let seen = false;
    let frameId = 0;

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;

      // Written in the event itself: the dot never trails the physical pointer.
      dot.style.transform = `translate3d(${pointerX - DOT_SIZE / 2}px, ${pointerY - DOT_SIZE / 2}px, 0)`;

      if (!seen) {
        seen = true;
        ringX = pointerX;
        ringY = pointerY;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
    };

    const onPointerOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const next = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      if (next === interactive) return;
      interactive = next;
      ring.style.opacity = seen ? '1' : '0';
    };

    const onPointerLeave = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    const onPointerEnter = () => {
      if (seen) dot.style.opacity = '1';
    };

    const onFrame = () => {
      const targetSize = interactive ? RING_SIZE_ACTIVE : RING_SIZE;
      ringX += (pointerX - ringX) * RING_LERP;
      ringY += (pointerY - ringY) * RING_LERP;
      ringSize += (targetSize - ringSize) * RING_LERP;

      ring.style.width = `${ringSize}px`;
      ring.style.height = `${ringSize}px`;
      ring.style.transform = `translate3d(${ringX - ringSize / 2}px, ${ringY - ringSize / 2}px, 0)`;

      frameId = window.requestAnimationFrame(onFrame);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('pointerenter', onPointerEnter);
    frameId = window.requestAnimationFrame(onFrame);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('pointerenter', onPointerEnter);
      window.cancelAnimationFrame(frameId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] rounded-full border border-white/60 opacity-0 shadow-[0_0_22px_rgba(255,255,255,0.12)] will-change-transform"
        style={{ width: RING_SIZE, height: RING_SIZE }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full bg-white/90 opacity-0 shadow-[0_0_16px_rgba(255,255,255,0.48)] will-change-transform"
        style={{ width: DOT_SIZE, height: DOT_SIZE }}
      />
    </>
  );
}
