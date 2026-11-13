import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { c, H, s, T, TOTAL, W } from "./brand";
import { EndCard, S1, S10, S2, S3, S4, S5, S6, S7, S8, S9 } from "./scenes";

const SCENES: { from: number; to: number; C: React.FC }[] = [
  { from: T.open, to: T.build, C: S1 },
  { from: T.build, to: T.systems, C: S2 },
  { from: T.systems, to: T.intelligence, C: S3 },
  { from: T.intelligence, to: T.design, C: S4 },
  { from: T.design, to: T.experiments, C: S5 },
  { from: T.experiments, to: T.ventures, C: S6 },
  { from: T.ventures, to: T.clients, C: S7 },
  { from: T.clients, to: T.words, C: S8 },
  { from: T.words, to: T.collapse, C: S9 },
  { from: T.collapse, to: T.endCard, C: S10 },
];

// Scenes are authored for the full 1920x1080 frame; the 1.2x scale gives the
// diagrams poster-like presence. Keep key content inside ~80px safe margins.
const SCALE = 1.2;

export const Trailer: React.FC = () => (
  <AbsoluteFill style={{ background: c.bg }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `linear-gradient(${c.line} 1px, transparent 1px), linear-gradient(90deg, ${c.line} 1px, transparent 1px)`,
        backgroundSize: "64px 64px",
        opacity: 0.5,
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: W,
        height: H,
        transform: `scale(${SCALE})`,
        transformOrigin: "center",
      }}
    >
      {SCENES.map(({ from, to, C }) => (
        <Sequence key={from} from={s(from)} durationInFrames={s(to) - s(from)}>
          <C />
        </Sequence>
      ))}
    </div>
    <Sequence from={s(T.endCard)} durationInFrames={TOTAL - s(T.endCard)}>
      <EndCard />
    </Sequence>
  </AbsoluteFill>
);
