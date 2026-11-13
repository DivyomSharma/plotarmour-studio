import React from "react";
import { AbsoluteFill, Easing, Img, staticFile } from "remotion";
import { loadFont as loadHand } from "@remotion/google-fonts/Caveat";
import { loadFont as loadPoster } from "@remotion/google-fonts/BebasNeue";
import { font } from "../brand";
import {
  FG,
  HAIR,
  IN_OUT,
  MUTED,
  Mono,
  OUT,
  prog,
  typed,
  useT,
} from "../intern/kit";
import { serif, serifItalic } from "../reel/bits";

export {
  FG,
  GREEN,
  GLIDE,
  HAIR,
  HAIR_S,
  IN_OUT,
  MUTED,
  Mono,
  OUT,
  OUT_QUART,
  Pill,
  CheckIcon,
  Cursor,
  Rise,
  RiseWords,
  display,
  glass,
  mix,
  prog,
  typed,
  useT,
} from "../intern/kit";
export { Shot, VerityMark, Win } from "../reel/bits";
export { serif, serifItalic };

/** Brand reel canvas: 16:9. */
export const CW = 1920;
export const CH = 1080;
export const FPS = 30;

export const hand = loadHand("normal", {
  weights: ["700"],
  subsets: ["latin"],
}).fontFamily;
export const poster = loadPoster("normal", {
  weights: ["400"],
  subsets: ["latin"],
}).fontFamily;
export const sans = font.display;
export const mono = font.mono;

/** Category accents from src/index.css. */
export const PAL = {
  blue: "#2563eb",
  green: "#22c55e",
  purple: "#a855f7",
  orange: "#f97316",
  rose: "#e11d48",
  yellow: "#facc15",
} as const;
export const PAL_LIST = Object.values(PAL);

export const POP = Easing.bezier(0.34, 1.5, 0.64, 1);

/** Deterministic 0..1 noise. */
export const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Absolutely positioned (centre anchored) element that pops in and drifts. */
export const Pop: React.FC<{
  at: number;
  x: number;
  y: number;
  rot?: number;
  dur?: number;
  out?: number;
  drift?: number;
  sp?: number;
  ph?: number;
  scale?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({
  at,
  x,
  y,
  rot = 0,
  dur = 0.6,
  out,
  drift = 0,
  sp = 0.9,
  ph = 0,
  scale = 1,
  style,
  children,
}) => {
  const t = useT();
  const p = prog(t, at, at + dur, POP);
  const o =
    prog(t, at, at + 0.25) *
    (out === undefined ? 1 : 1 - prog(t, out, out + 0.4, IN_OUT));
  if (o <= 0.001) return null;
  const dx = Math.sin(t * sp + ph) * drift;
  const dy = Math.cos(t * sp * 0.83 + ph * 1.7) * drift;
  return (
    <div
      style={{
        position: "absolute",
        left: x + dx,
        top: y + dy,
        opacity: o,
        transform: `translate(-50%, -50%) rotate(${
          rot + Math.sin(t * sp * 0.7 + ph) * drift * 0.05
        }deg) scale(${p * scale})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Hand-drawn stroke that draws itself on. */
export const Scribble: React.FC<{
  d: string;
  vb: string;
  at: number;
  dur?: number;
  color?: string;
  w?: number;
  style?: React.CSSProperties;
}> = ({ d, vb, at, dur = 0.6, color = PAL.rose, w = 8, style }) => {
  const t = useT();
  const p = prog(t, at, at + dur, IN_OUT);
  return (
    <svg viewBox={vb} style={{ position: "absolute", overflow: "visible", ...style }}>
      <path
        d={d}
        pathLength={1}
        fill="none"
        stroke={color}
        strokeWidth={w}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={1}
        strokeDashoffset={1 - p}
      />
    </svg>
  );
};

/** Text with a line that cuts through it. */
export const Strike: React.FC<{
  at: number;
  dur?: number;
  color?: string;
  children: React.ReactNode;
}> = ({ at, dur = 0.45, color = PAL.rose, children }) => {
  const t = useT();
  const p = prog(t, at, at + dur, IN_OUT);
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span style={{ opacity: 1 - p * 0.55 }}>{children}</span>
      <span
        style={{
          position: "absolute",
          left: "-2%",
          top: "56%",
          height: "0.085em",
          width: `${p * 104}%`,
          background: color,
          borderRadius: 99,
        }}
      />
    </span>
  );
};

/** Typewriter with a blinking caret. */
export const Typed: React.FC<{
  text: string;
  at: number;
  cps?: number;
  caret?: boolean;
}> = ({ text, at, cps = 28, caret = true }) => {
  const t = useT();
  const s = typed(text, t, at, cps);
  const done = s.length >= text.length;
  const blink = Math.floor(t * 2.2) % 2 === 0;
  return (
    <>
      {s}
      {caret && t >= at && (!done || blink) ? (
        <span style={{ opacity: 0.8 }}>▍</span>
      ) : null}
    </>
  );
};

/** Section tag, top-left. */
export const Tag: React.FC<{ n: string; label: string; at?: number; color?: string }> = ({
  n,
  label,
  at = 0.1,
  color = FG,
}) => {
  const t = useT();
  const p = prog(t, at, at + 0.6);
  return (
    <div
      style={{
        position: "absolute",
        left: 120,
        top: 118,
        opacity: p,
        transform: `translateY(${(1 - p) * 10}px)`,
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}
    >
      <span style={{ width: p * 44, height: 2, background: color }} />
      <Mono size={18} track={0.3} color={color}>
        {n} — {label}
      </Mono>
    </div>
  );
};

/** Persistent chrome: brand lockup, url, chapter + progress. Inverts over light scenes. */
export type Chapter = { at: number; label: string };
export const Hud: React.FC<{ chapters: Chapter[]; total: number }> = ({
  chapters,
  total,
}) => {
  const t = useT();
  const idx = chapters.reduce((a, ch, i) => (t >= ch.at ? i : a), 0);
  const ch = chapters[idx];
  const swap = prog(t - ch.at, 0, 0.5, OUT);
  const fadeIn = prog(t, 0.4, 1.2);
  const fadeOut = 1 - prog(t, total - 3.4, total - 2.6);
  return (
    <AbsoluteFill
      style={{ opacity: fadeIn * fadeOut, mixBlendMode: "difference", pointerEvents: "none" }}
    >
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 40,
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <Img src={staticFile("logo-mark.png")} style={{ height: 28, width: "auto" }} />
        <span
          style={{
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: "-0.02em",
            color: "#fff",
          }}
        >
          PlotArmour Studio
        </span>
      </div>
      <div style={{ position: "absolute", right: 64, top: 46 }}>
        <Mono size={16} track={0.3} color="#fff">
          plotarmour.in
        </Mono>
      </div>
      <div style={{ position: "absolute", left: 64, right: 64, bottom: 38 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 12,
            opacity: swap,
            transform: `translateY(${(1 - swap) * 8}px)`,
          }}
        >
          <Mono size={15} track={0.3} color="#fff">
            {String(idx + 1).padStart(2, "0")} — {ch.label}
          </Mono>
          <Mono size={15} track={0.3} color="#fff">
            {String(Math.round(Math.min(1, t / total) * 100)).padStart(3, "0")}
          </Mono>
        </div>
        <div style={{ height: 2, background: "rgba(255,255,255,0.22)" }}>
          <div
            style={{
              height: "100%",
              width: `${Math.min(1, t / total) * 100}%`,
              background: "#fff",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Full-bleed coloured scene background that opens as an expanding circle. */
export const Reveal: React.FC<{
  bg: string;
  cx?: number;
  cy?: number;
  at?: number;
  dur?: number;
}> = ({ bg, cx = 70, cy = 50, at = 0, dur = 1.1 }) => {
  const t = useT();
  const p = prog(t, at, at + dur, IN_OUT);
  return (
    <AbsoluteFill
      style={{
        background: bg,
        clipPath: `circle(${p * 150}% at ${cx}% ${cy}%)`,
      }}
    />
  );
};

/** A row of repeated words scrolling sideways (no wrap needed: scenes are short). */
export const Marquee: React.FC<{
  items: string[];
  speed: number;
  dir?: 1 | -1;
  copies?: number;
  style?: React.CSSProperties;
  itemStyle?: React.CSSProperties;
  sep?: React.ReactNode;
}> = ({ items, speed, dir = 1, copies = 6, style, itemStyle, sep = "✦" }) => {
  const t = useT();
  const set = Array.from({ length: copies }).flatMap(() => items);
  const x = dir === 1 ? -t * speed : -3200 + t * speed;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 56,
        whiteSpace: "nowrap",
        transform: `translateX(${x}px)`,
        willChange: "transform",
        ...style,
      }}
    >
      {set.map((w, i) => (
        <React.Fragment key={i}>
          <span style={itemStyle}>{w}</span>
          <span style={{ opacity: 0.5, fontSize: "0.4em" }}>{sep}</span>
        </React.Fragment>
      ))}
    </div>
  );
};

export const outline = (px = 2, color: string = FG): React.CSSProperties => ({
  color: "transparent",
  WebkitTextStroke: `${px}px ${color}`,
});

/** Simple icons (24 box). */
export const Icon: React.FC<{
  name: "bulb" | "spark" | "play" | "arrow" | "plus" | "check" | "x" | "loop";
  size?: number;
  color?: string;
  stroke?: number;
}> = ({ name, size = 32, color = FG, stroke = 1.8 }) => {
  const paths: Record<string, string> = {
    bulb: "M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0012 3z",
    spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
    play: "M8 5v14l11-7z",
    arrow: "M5 12h14M13 6l6 6-6 6",
    plus: "M12 5v14M5 12h14",
    check: "M5 12.8l4.5 4.4L19 7.6",
    x: "M6 6l12 12M18 6L6 18",
    loop: "M4 12a8 8 0 0113.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 01-13.7 5.6L4 15.5M4 20v-4.5h4.5",
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={name === "play" || name === "spark" ? color : "none"}>
      <path
        d={paths[name]}
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const muted = MUTED;
export const hair = HAIR;
