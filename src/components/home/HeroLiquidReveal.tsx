import { useEffect, useRef } from "react";

/**
 * Real-time canvas liquid reveal (hero-animation-spec §2). The base layer is
 * after.jpg (architectural render, always shown); a fading cursor-brush trail
 * paints before.jpg (wireframe CAD blueprint) along the pointer. Under
 * prefers-reduced-motion the canvas loop is skipped and only the base shows.
 *
 * Params are normative: brush radius 143px × DPR, decay 0.016/frame, step
 * interpolation max(radius × 0.3, 1) to avoid gaps on fast movement.
 */
export function HeroLiquidReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduce) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const RADIUS = 143 * dpr;
    const DECAY = 0.016;
    const STEP = Math.max(RADIUS * 0.3, 1);

    let W = 0;
    let H = 0;
    let raf = 0;
    let last: { x: number; y: number } | null = null;
    let queue: { x: number; y: number }[] = [];

    const cover = document.createElement("canvas");
    const coverCtx = cover.getContext("2d")!;
    const brush = document.createElement("canvas");
    const brushCtx = brush.getContext("2d")!;

    const coverImg = new Image();
    let coverReady = false;
    coverImg.src = "/hero/before.jpg";

    function drawCover() {
      if (!coverReady || W === 0) return;
      cover.width = W;
      cover.height = H;
      brush.width = W;
      brush.height = H;
      const s = Math.max(W / coverImg.width, H / coverImg.height);
      const w = coverImg.width * s;
      const h = coverImg.height * s;
      coverCtx.clearRect(0, 0, W, H);
      coverCtx.drawImage(coverImg, (W - w) / 2, (H - h) / 2, w, h);
    }

    function resize() {
      const r = canvas!.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width * dpr));
      H = Math.max(1, Math.round(r.height * dpr));
      canvas!.width = W;
      canvas!.height = H;
      drawCover();
    }

    coverImg.onload = () => {
      coverReady = true;
      drawCover();
    };

    function addPoint(x: number, y: number) {
      if (last) {
        const dx = x - last.x;
        const dy = y - last.y;
        const dist = Math.hypot(dx, dy);
        if (dist > STEP) {
          const n = Math.floor(dist / STEP);
          for (let i = 1; i <= n; i++) queue.push({ x: last.x + (dx * i) / n, y: last.y + (dy * i) / n });
        }
      }
      queue.push({ x, y });
      last = { x, y };
    }

    function onMove(e: PointerEvent) {
      const r = canvas!.getBoundingClientRect();
      addPoint((e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr);
    }

    function tick() {
      // Fade the existing trail.
      ctx!.globalCompositeOperation = "destination-out";
      ctx!.fillStyle = `rgba(0,0,0,${DECAY})`;
      ctx!.fillRect(0, 0, W, H);

      if (queue.length && coverReady) {
        brushCtx.clearRect(0, 0, W, H);
        brushCtx.globalCompositeOperation = "source-over";
        for (const p of queue) {
          const g = brushCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, RADIUS);
          g.addColorStop(0, "rgba(0,0,0,1)");
          g.addColorStop(1, "rgba(0,0,0,0)");
          brushCtx.fillStyle = g;
          brushCtx.beginPath();
          brushCtx.arc(p.x, p.y, RADIUS, 0, Math.PI * 2);
          brushCtx.fill();
        }
        // Keep only the wireframe pixels under the brush shape.
        brushCtx.globalCompositeOperation = "source-in";
        brushCtx.drawImage(cover, 0, 0);
        brushCtx.globalCompositeOperation = "source-over";
        // Transfer the trail onto the visible canvas.
        ctx!.globalCompositeOperation = "source-over";
        ctx!.drawImage(brush, 0, 0);
        queue = [];
      }
      raf = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduce]);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Base layer — always shown */}
      <img
        src="/hero/after.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Reveal trail */}
      {!reduce && <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />}
      {/* Legibility scrim — dark over the text column, lighter where the reveal reads */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.94)_0%,rgba(5,5,5,0.82)_34%,rgba(5,5,5,0.45)_66%,rgba(5,5,5,0.6)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.7)_0%,transparent_28%,transparent_62%,rgba(5,5,5,0.85)_100%)]" />
    </div>
  );
}
