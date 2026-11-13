import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { c, font } from "./brand";

/** Fade envelope for a scene; reads its length from the enclosing Sequence. */
export const Env: React.FC<{ children: React.ReactNode; fadeIn?: boolean }> = ({
  children,
  fadeIn = true,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const opacity = fadeIn
    ? interpolate(
        frame,
        [0, 8, durationInFrames - 8, durationInFrames],
        [0, 1, 1, 0],
      )
    : interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], {
        extrapolateLeft: "clamp",
      });
  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>{children}</div>
  );
};

export const smooth = { damping: 200 } as const;
export const lively = { damping: 18, stiffness: 120 } as const;

/** 0..1 spring starting at `delay` frames into the scene. */
export const useSpr = (
  delay = 0,
  config: { damping: number; stiffness?: number } = smooth,
) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config });
};

/** Place a child by its centre, in world coordinates. */
export const At: React.FC<{
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  children: React.ReactNode;
}> = ({ x, y, scale = 1, opacity = 1, children }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `translate(-50%, -50%) scale(${scale})`,
      opacity,
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </div>
);

export const Label: React.FC<{
  children: React.ReactNode;
  active?: boolean;
  size?: number;
}> = ({ children, active = true, size = 22 }) => (
  <span
    style={{
      fontFamily: font.mono,
      fontSize: size,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color: active ? c.fg : c.dim,
    }}
  >
    {children}
  </span>
);

export const Display: React.FC<{
  children: React.ReactNode;
  size: number;
  color?: string;
}> = ({ children, size, color = c.fg }) => (
  <span
    style={{
      fontFamily: font.display,
      fontWeight: 700,
      fontSize: size,
      letterSpacing: "-0.03em",
      lineHeight: 1,
      color,
    }}
  >
    {children}
  </span>
);

export const Chip: React.FC<{
  children: React.ReactNode;
  w?: number;
  h?: number;
  active?: boolean;
}> = ({ children, w = 300, h = 110, active = true }) => (
  <div
    style={{
      width: w,
      height: h,
      border: `1.5px solid ${active ? c.fg : c.dim}`,
      background: c.card,
      borderRadius: 14,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {children}
  </div>
);

export const remap = (
  v: number,
  a: number,
  b: number,
  from: number,
  to: number,
) =>
  interpolate(v, [a, b], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
