import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { c, font } from "../brand";

/* ------------------------------------------------------------------ */
/* Canvas + tokens (mirror src/index.css; accent = --engineering)      */
/* ------------------------------------------------------------------ */
export const IW = 1440;
export const IH = 1080; // 4:3
export const GREEN = "#22c55e";
export const HAIR = "rgba(255,255,255,0.10)";
export const HAIR_S = "rgba(255,255,255,0.18)";
export const MUTED = c.muted;
export const FG = c.fg;

/* Same curves the site uses (HomeHero.tsx / --ease-out). */
export type Ease = (n: number) => number;
export const OUT: Ease = Easing.bezier(0.22, 1, 0.36, 1);
export const OUT_CUBIC: Ease = Easing.bezier(0.215, 0.61, 0.355, 1);
export const OUT_QUART: Ease = Easing.bezier(0.165, 0.84, 0.44, 1);
export const IN_OUT: Ease = Easing.bezier(0.65, 0, 0.35, 1);
export const GLIDE: Ease = Easing.bezier(0.4, 0, 0.2, 1);

/** Everything is authored in seconds so the reel renders at any fps. */
export const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};

/** 0..1 progress of `t` between a and b. */
export const prog = (t: number, a: number, b: number, ease: Ease = OUT) =>
  interpolate(t, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

/** Critically damped spring (no overshoot) started at `at` seconds. */
export const useSpr = (
  at: number,
  config: { damping: number; stiffness?: number; mass?: number } = {
    damping: 200,
  },
) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: Math.max(0, frame - at * fps), fps, config });
};

export const typed = (s: string, t: number, at: number, cps = 30) =>
  s.slice(0, Math.max(0, Math.floor((t - at) * cps)));

/* ------------------------------------------------------------------ */
/* Text                                                                */
/* ------------------------------------------------------------------ */

/** Headline line that rises out of a mask — same mechanic as the site hero. */
export const Rise: React.FC<{
  children: React.ReactNode;
  at: number;
  dur?: number;
  style?: React.CSSProperties;
}> = ({ children, at, dur = 0.9, style }) => {
  const t = useT();
  const p = prog(t, at, at + dur, OUT_CUBIC);
  return (
    <span
      style={{
        display: "block",
        overflow: "hidden",
        paddingBottom: "0.22em",
        marginBottom: "-0.22em",
        paddingTop: "0.05em",
        ...style,
      }}
    >
      <span
        style={{
          display: "block",
          transform: `translateY(${(1 - p) * 108}%)`,
          opacity: Math.min(1, p * 4),
          willChange: "transform",
        }}
      >
        {children}
      </span>
    </span>
  );
};

/** Word-by-word rise (site's HERO_SUPPORT reveal). */
export const RiseWords: React.FC<{
  text: string;
  at: number;
  stagger?: number;
  dur?: number;
  color?: string;
  hi?: Record<string, string>;
}> = ({ text, at, stagger = 0.045, dur = 0.7, color, hi }) => {
  const t = useT();
  return (
    <>
      {text.split(" ").map((w, i) => {
        const p = prog(t, at + i * stagger, at + i * stagger + dur, OUT_QUART);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              overflow: "hidden",
              verticalAlign: "bottom",
              paddingBottom: "0.2em",
              marginBottom: "-0.2em",
            }}
          >
            <span
              style={{
                display: "inline-block",
                transform: `translateY(${(1 - p) * 105}%)`,
                opacity: Math.min(1, p * 3),
                color: (hi && hi[w]) || color,
              }}
            >
              {w}
              {" "}
            </span>
          </span>
        );
      })}
    </>
  );
};

export const Mono: React.FC<{
  children: React.ReactNode;
  size?: number;
  color?: string;
  track?: number;
  style?: React.CSSProperties;
}> = ({ children, size = 20, color = MUTED, track = 0.22, style }) => (
  <span
    style={{
      fontFamily: font.mono,
      fontSize: size,
      letterSpacing: `${track}em`,
      textTransform: "uppercase",
      color,
      ...style,
    }}
  >
    {children}
  </span>
);

export const display = (
  size: number,
  extra: React.CSSProperties = {},
): React.CSSProperties => ({
  fontFamily: font.display,
  fontWeight: 700,
  fontSize: size,
  lineHeight: 0.98,
  letterSpacing: "-0.04em",
  color: FG,
  margin: 0,
  ...extra,
});

/* ------------------------------------------------------------------ */
/* Surfaces                                                            */
/* ------------------------------------------------------------------ */
export const glass = (
  radius = 28,
  extra: React.CSSProperties = {},
): React.CSSProperties => ({
  background:
    "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.012)), #0d0d0d",
  border: `1px solid ${HAIR}`,
  borderRadius: radius,
  boxShadow:
    "0 50px 120px rgba(0,0,0,0.65), 0 2px 0 rgba(255,255,255,0.05) inset",
  ...extra,
});

export const Pill: React.FC<{
  children: React.ReactNode;
  dot?: string;
  size?: number;
  pad?: string;
  bg?: string;
  color?: string;
  border?: string;
}> = ({
  children,
  dot,
  size = 20,
  pad = "14px 26px",
  bg = "rgba(255,255,255,0.04)",
  color = MUTED,
  border = HAIR_S,
}) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 14,
      padding: pad,
      borderRadius: 999,
      background: bg,
      border: `1px solid ${border}`,
      whiteSpace: "nowrap",
    }}
  >
    {dot ? (
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: 999,
          background: dot,
          boxShadow: `0 0 18px ${dot}`,
        }}
      />
    ) : null}
    <Mono size={size} color={color} track={0.28}>
      {children}
    </Mono>
  </span>
);

export const CheckIcon: React.FC<{
  p: number;
  size?: number;
  color?: string;
  stroke?: number;
}> = ({ p, size = 28, color = "#050505", stroke = 3.2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M5.5 12.8 L10 17.2 L18.6 7.6"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={26}
      strokeDashoffset={26 * (1 - p)}
    />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Cursor                                                              */
/* ------------------------------------------------------------------ */
export type Key = [t: number, x: number, y: number];

const pathAt = (t: number, keys: Key[]) => {
  if (t <= keys[0][0]) return { x: keys[0][1], y: keys[0][2] };
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const [t0, x0, y0] = keys[i - 1];
      const [t1, x1, y1] = keys[i];
      const p = GLIDE((t - t0) / (t1 - t0));
      return { x: mix(x0, x1, p), y: mix(y0, y1, p) };
    }
  }
  const l = keys[keys.length - 1];
  return { x: l[1], y: l[2] };
};

export const Cursor: React.FC<{
  keys: Key[];
  clicks?: number[];
  show?: number;
  hide?: number;
}> = ({ keys, clicks = [], show = 0, hide = 1e9 }) => {
  const t = useT();
  const { x, y } = pathAt(t, keys);
  const vis = prog(t, show, show + 0.3) * (1 - prog(t, hide, hide + 0.3));
  let press = 0;
  let ring = 0;
  let ringAt = 0;
  for (const ct of clicks) {
    if (t >= ct - 0.06 && t < ct + 0.18) {
      press = Math.max(press, 1 - Math.abs(t - (ct + 0.06)) / 0.12);
    }
    if (t >= ct && t < ct + 0.6) {
      ring = 1;
      ringAt = ct;
    }
  }
  const rp = ring ? prog(t, ringAt, ringAt + 0.6, OUT) : 0;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        transform: `translate(${x}px, ${y}px)`,
        opacity: vis,
        zIndex: 50,
        pointerEvents: "none",
      }}
    >
      {ring ? (
        <div
          style={{
            position: "absolute",
            left: -34,
            top: -34,
            width: 68,
            height: 68,
            borderRadius: 999,
            border: "2px solid rgba(255,255,255,0.7)",
            opacity: 1 - rp,
            transform: `scale(${mix(0.3, 1.1, rp)})`,
          }}
        />
      ) : null}
      <svg
        width={44}
        height={44}
        viewBox="0 0 24 24"
        style={{
          transform: `scale(${1 - press * 0.14})`,
          transformOrigin: "5px 3px",
          filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.55))",
        }}
      >
        <path
          d="M5.2 3 L5.2 19.4 L9.6 15.5 L12.3 21.6 L14.9 20.4 L12.2 14.4 L18 14.2 Z"
          fill="#fafafa"
          stroke="#050505"
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Scene envelope: push-through transition (2D only)                   */
/* ------------------------------------------------------------------ */
export const Fx: React.FC<{
  children: React.ReactNode;
  inS?: number;
  outS?: number;
}> = ({ children, inS = 0.6, outS = 0.6 }) => {
  const t = useT();
  const { durationInFrames, fps } = useVideoConfig();
  const D = durationInFrames / fps;
  const pi = inS > 0 ? prog(t, 0, inS, OUT) : 1;
  const po = outS > 0 ? prog(t, D - outS, D, IN_OUT) : 0;
  const opacity = Math.min(1, pi * 1.6) * (1 - po);
  const scale = mix(1.045, 1, pi) * mix(1, 0.965, po);
  const blur = (1 - pi) * 9 + po * 9;
  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `scale(${scale})`,
        filter: blur > 0.15 ? `blur(${blur}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Persistent layer: grid, light, grain, HUD                           */
/* ------------------------------------------------------------------ */
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

export const Stage: React.FC = () => {
  const t = useT();
  const lx = 50 + Math.sin(t * 0.21) * 16;
  const ly = 30 + Math.cos(t * 0.17) * 8;
  return (
    <AbsoluteFill style={{ background: c.bg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: -144,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.045) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.045) 2px, transparent 2px)",
          backgroundSize: "72px 72px",
          transform: `translate3d(${-((t * 7) % 72)}px, ${-((t * 4.5) % 72)}px, 0)`,
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 62% at 50% 46%, #000 20%, transparent 78%)",
          maskImage:
            "radial-gradient(ellipse 70% 62% at 50% 46%, #000 20%, transparent 78%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(900px 700px at ${lx}% ${ly}%, rgba(255,255,255,0.075), transparent 62%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 85% 80% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: GRAIN,
          opacity: 0.07,
          mixBlendMode: "overlay",
        }}
      />
    </AbsoluteFill>
  );
};

export type Chapter = { at: number; label: string };

export const Hud: React.FC<{ chapters: Chapter[]; total: number }> = ({
  chapters,
  total,
}) => {
  const t = useT();
  const idx = chapters.reduce((a, ch, i) => (t >= ch.at ? i : a), 0);
  const ch = chapters[idx];
  const local = t - ch.at;
  const swap = prog(local, 0, 0.5, OUT);
  const fadeIn = prog(t, 0.6, 1.4);
  const fadeOut = 1 - prog(t, total - 1.4, total - 0.6);
  const pct = Math.round(Math.min(1, t / total) * 100);
  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          top: 44,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Img
            src={staticFile("logo-mark.png")}
            style={{ height: 30, width: "auto" }}
          />
          <span
            style={{
              fontFamily: font.display,
              fontWeight: 700,
              fontSize: 22,
              letterSpacing: "-0.02em",
              color: FG,
            }}
          >
            PlotArmour Studio
          </span>
        </div>
        <Mono size={16} track={0.3}>
          Sales &amp; Outreach · Internship
        </Mono>
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          bottom: 40,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 14,
            opacity: swap,
            transform: `translateY(${(1 - swap) * 8}px)`,
          }}
        >
          <Mono size={16} track={0.3} color={FG}>
            {String(idx + 1).padStart(2, "0")} — {ch.label}
          </Mono>
          <Mono size={16} track={0.3} color={FG}>
            {String(pct).padStart(3, "0")}
          </Mono>
        </div>
        <div
          style={{
            height: 2,
            background: "rgba(255,255,255,0.10)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${Math.min(1, t / total) * 100}%`,
              background: FG,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
