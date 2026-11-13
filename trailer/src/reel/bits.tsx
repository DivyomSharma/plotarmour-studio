import React from "react";
import { Img, OffthreadVideo, staticFile, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/InstrumentSerif";
import { HAIR, IN_OUT, Mono, OUT, mix, prog, useT } from "../intern/kit";

/** Studio reel canvas: 9:8. */
export const W = 1440;
export const H = 1280;
export const FPS = 60;
export const M = 96; // side margin

export const serif = loadFont("normal", {
  weights: ["400"],
  subsets: ["latin"],
}).fontFamily;
export const serifItalic = loadFont("italic", {
  weights: ["400"],
  subsets: ["latin"],
}).fontFamily;

/** Venture themes, taken from each repo (globals.css / hero banners). */
export const THEME = {
  convoke: { accent: "#7b0014", bg: "#fdf3f3" },
  candor: { accent: "#e9b98a", bg: "#0d0805" },
  verity: { accent: "#0a84ff", bg: "#eef5ff" },
} as const;

/** Shows children between a and b (seconds, scene-local) with a soft fade. */
export const Win: React.FC<{
  a: number;
  b?: number;
  children: React.ReactNode;
}> = ({ a, b, children }) => {
  const t = useT();
  const p = prog(t, a, a + 0.3, OUT);
  const q = b === undefined ? 0 : prog(t, b - 0.3, b, IN_OUT);
  const o = p * (1 - q);
  if (o <= 0.001) return null;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: o,
      }}
    >
      {children}
    </div>
  );
};

/** The Spline hero robot (captured from the site) as a video layer. */
export const RobotCam: React.FC<{
  from: number;
  cx: number;
  cy: number;
  scale?: number;
  opacity?: number;
}> = ({ from, cx, cy, scale = 1, opacity = 1 }) => {
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        left: cx - 720,
        top: cy - 540,
        width: 1440,
        height: 1080,
        transform: `scale(${scale})`,
        opacity,
        mixBlendMode: "lighten",
        WebkitMaskImage:
          "radial-gradient(ellipse 36% 52% at 50% 46%, #000 52%, transparent 100%)",
        maskImage:
          "radial-gradient(ellipse 36% 52% at 50% 46%, #000 52%, transparent 100%)",
      }}
    >
      <OffthreadVideo
        src={staticFile("robot.mp4")}
        startFrom={Math.round(from * fps)}
        muted
        style={{ width: 1440, height: 1080, objectFit: "cover" }}
      />
    </div>
  );
};

/** Glass-framed still. */
export const Shot: React.FC<{
  src: string;
  w: number;
  h: number;
  r?: number;
  zoom?: number;
  pos?: string;
  origin?: string;
  style?: React.CSSProperties;
}> = ({ src, w, h, r = 28, zoom = 1, pos = "50% 0%", origin = "50% 50%", style }) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: r,
      overflow: "hidden",
      border: `1px solid ${HAIR}`,
      boxShadow:
        "0 60px 140px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04) inset",
      background: "#0a0a0a",
      ...style,
    }}
  >
    <Img
      src={staticFile(src)}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: pos,
        transform: `scale(${zoom})`,
        transformOrigin: origin,
      }}
    />
  </div>
);

/** Verity hourglass mark (geometry from verity/design). */
export const VerityMark: React.FC<{ h?: number; color?: string }> = ({
  h = 60,
  color = "#fafafa",
}) => (
  <svg width={(h * 24) / 30} height={h} viewBox="0 0 24 30" fill={color}>
    <path d="M2.6 1.6h18.8a1.6 1.6 0 011.2 2.7L13.2 14a1.6 1.6 0 01-2.4 0L1.4 4.3A1.6 1.6 0 012.6 1.6z" />
    <path d="M10.8 16a1.6 1.6 0 012.4 0l9.4 9.7a1.6 1.6 0 01-1.2 2.7H2.6a1.6 1.6 0 01-1.2-2.7z" />
  </svg>
);

/** Small mono section tag, kept below the reel UI safe zone. */
export const Tag: React.FC<{ n: string; label: string }> = ({ n, label }) => {
  const t = useT();
  const p = prog(t, 0.1, 0.7);
  return (
    <div
      style={{
        position: "absolute",
        left: M,
        top: 72,
        opacity: p,
        transform: `translateY(${(1 - p) * 10}px)`,
        display: "flex",
        alignItems: "center",
        gap: 16,
      }}
    >
      <span
        style={{
          width: mix(0, 44, p),
          height: 2,
          background: "#fafafa",
        }}
      />
      <Mono size={20} track={0.28} color="#fafafa">
        {n} — {label}
      </Mono>
    </div>
  );
};
