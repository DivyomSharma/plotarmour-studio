import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import { font } from "../brand";
import {
  FG,
  GLIDE,
  GREEN,
  MUTED,
  Mono,
  OUT,
  OUT_QUART,
  Rise,
  Stage,
  mix,
  prog,
  useT,
} from "../intern/kit";

/** Reusable 9:16 sign-off for every PlotArmour reel. */
export const OUTRO_W = 1080;
export const OUTRO_H = 1920;
export const OUTRO_FPS = 60;
export const OUTRO_SECONDS = 3.2;
export const OUTRO_FRAMES = Math.round(OUTRO_SECONDS * OUTRO_FPS);

const MID = OUTRO_H / 2;

/* Robot is the Spline hero captured from the site (public/robot.mp4, 4:3).
   Shown at native height so the arm span fits the 1080 width. */
const RobotLayer: React.FC = () => {
  const t = useT();
  const { fps } = useVideoConfig();
  const open = prog(t, 0.2, 1.25, OUT);
  const drift = prog(t, 0, OUTRO_SECONDS, GLIDE);
  const w = 1584;
  const h = 1188;
  return (
    <AbsoluteFill
      style={{
        clipPath: `inset(${(1 - open) * 50}% 0 ${(1 - open) * 50}% 0)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: (OUTRO_W - w) / 2,
          top: 120 - drift * 16,
          width: w,
          height: h,
          mixBlendMode: "lighten",
          filter: `brightness(${mix(0.45, 1, open)})`,
          transform: `scale(${mix(1.08, 1, prog(t, 0.2, 2.4, OUT_QUART))})`,
          WebkitMaskImage:
            "radial-gradient(ellipse 50% 40% at 50% 40%, #000 50%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 50% 40% at 50% 40%, #000 50%, transparent 100%)",
        }}
      >
        <OffthreadVideo
          src={staticFile("robot.mp4")}
          startFrom={Math.round(11 * fps)}
          muted
          style={{ width: w, height: h, objectFit: "cover" }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* A single line of light that opens the frame like a shutter. */
const Beam: React.FC = () => {
  const t = useT();
  const grow = prog(t, 0, 0.45, OUT);
  const fade = 1 - prog(t, 0.55, 1.2);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: MID - 1.5,
        width: OUTRO_W,
        height: 3,
        background:
          "linear-gradient(90deg, transparent, #fafafa 30%, #fafafa 70%, transparent)",
        transform: `scaleX(${grow})`,
        opacity: fade,
        boxShadow: "0 0 60px 8px rgba(255,255,255,0.55)",
      }}
    />
  );
};

const Lockup: React.FC = () => {
  const t = useT();
  const mark = prog(t, 0.95, 1.7, OUT);
  const shine = prog(t, 1.55, 2.3, GLIDE);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 1180,
        textAlign: "center",
      }}
    >
      <div
        style={{
          position: "relative",
          display: "inline-block",
          opacity: mark,
          transform: `scale(${mix(0.82, 1, mark)})`,
          filter: mark < 0.98 ? `blur(${(1 - mark) * 14}px)` : undefined,
        }}
      >
        <Img
          src={staticFile("logo-mark.png")}
          style={{ height: 100, width: "auto", display: "block" }}
        />
        {/* specular sweep, clipped to the mark */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            WebkitMaskImage: `url(${staticFile("logo-mark.png")})`,
            maskImage: `url(${staticFile("logo-mark.png")})`,
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
            background: `linear-gradient(105deg, transparent ${mix(-30, 110, shine) - 18}%, rgba(255,255,255,0.95) ${mix(-30, 110, shine)}%, transparent ${mix(-30, 110, shine) + 18}%)`,
            opacity: shine > 0 && shine < 1 ? 1 : 0,
            mixBlendMode: "plus-lighter",
          }}
        />
      </div>
      <div
        style={{
          marginTop: 24,
          fontFamily: font.display,
          fontWeight: 700,
          fontSize: 92,
          lineHeight: 1,
          letterSpacing: "-0.045em",
          color: FG,
        }}
      >
        <Rise at={1.2} dur={0.85}>
          PlotArmour Studio
        </Rise>
      </div>
      <div style={{ marginTop: 24 }}>
        <Rise at={1.55} dur={0.8}>
          <Mono size={25} track={0.3} color={MUTED}>
            Bold ideas, shipped with precision
          </Mono>
        </Rise>
      </div>
      <div
        style={{
          marginTop: 22,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 14,
          opacity: prog(t, 1.95, 2.5),
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 99,
            background: GREEN,
            boxShadow: `0 0 18px ${GREEN}`,
          }}
        />
        <Mono size={22} track={0.22} color={FG}>
          studio.plotarmour.in
        </Mono>
      </div>
    </div>
  );
};

export const PlotArmourOutro: React.FC = () => (
  <AbsoluteFill>
    <Stage />
    <RobotLayer />
    <Beam />
    <Lockup />
    {/* tiny sting; mute the layer if the reel already has music */}
    <Sequence from={Math.round(0.05 * OUTRO_FPS)}>
      <Audio src={staticFile("sfx/whoosh.wav")} volume={0.4} />
    </Sequence>
    <Sequence from={Math.round(0.95 * OUTRO_FPS)}>
      <Audio src={staticFile("sfx/hit.wav")} volume={0.55} />
    </Sequence>
    <Sequence from={Math.round(1.9 * OUTRO_FPS)}>
      <Audio src={staticFile("sfx/chime.wav")} volume={0.35} />
    </Sequence>
  </AbsoluteFill>
);
