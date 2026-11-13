import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
} from "remotion";
import { Fx, Stage } from "../intern/kit";
import { FPS, Hud } from "./kit";
import {
  S1Imagine,
  S2Ideas,
  S2bWill,
  S3Brand,
  S4Disciplines,
} from "./scenes-1";
import { S5Build, S6Creative, S7Identity, S8Own } from "./scenes-2";
import {
  S9Convoke,
  S10Verity,
  S11Same,
  S12Details,
  S13More,
  S14End,
} from "./scenes-3";

const OVERLAP = 0.5;

type Scene = { len: number; C: React.FC; label: string };

/** Beats follow the brand-reel script, in order. */
export const SCENES: Scene[] = [
  { len: 12, C: S1Imagine, label: "Imagine vs make" },
  { len: 5.5, C: S2Ideas, label: "Ideas" },
  { len: 9.5, C: S2bWill, label: "Willingness" },
  { len: 7, C: S3Brand, label: "PlotArmour Studio" },
  { len: 10, C: S4Disciplines, label: "Technology · Design · Creative" },
  { len: 10, C: S5Build, label: "Build" },
  { len: 10, C: S6Creative, label: "Creative" },
  { len: 8, C: S7Identity, label: "Brand" },
  { len: 6, C: S8Own, label: "Our own products" },
  { len: 7, C: S9Convoke, label: "Convoke" },
  { len: 7, C: S10Verity, label: "Verity" },
  { len: 11, C: S11Same, label: "Same thinking" },
  { len: 10, C: S12Details, label: "Details" },
  { len: 6.5, C: S13More, label: "More to build" },
  { len: 9, C: S14End, label: "We build what comes next" },
];

export const STARTS = SCENES.reduce<number[]>(
  (a, _s, i) => [...a, i === 0 ? 0 : a[i - 1] + SCENES[i - 1].len],
  [],
);
export const BRAND_SECONDS = SCENES.reduce((n, s) => n + s.len, 0);
export const BRAND_FRAMES = Math.round(BRAND_SECONDS * FPS);

const MUSIC_LEN = 84.8; // public/music.mp3

/** Synthesised UI sounds (public/sfx): [seconds, file, volume]. */
const SFX: [number, string, number][] = [
  [0.1, "hit", 0.4],
  ...STARTS.slice(1).map((s): [number, string, number] => [
    s - 0.2,
    "whoosh",
    0.35,
  ]),
  [STARTS[3] + 0.6, "hit", 0.55],
  [STARTS[12] + 5.3, "chime", 0.35],
  [STARTS[14] + 0.9, "hit", 0.6],
  [STARTS[14] + 2.6, "chime", 0.4],
];

const Sound: React.FC = () => {
  const loopAt = MUSIC_LEN - 3;
  return (
    <>
      <Audio
        src={staticFile("music.mp3")}
        volume={(f) =>
          interpolate(f / FPS, [0, 1.5, loopAt, MUSIC_LEN], [0, 0.5, 0.5, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />
      <Sequence from={Math.round(loopAt * FPS)}>
        <Audio
          src={staticFile("music.mp3")}
          volume={(f) =>
            interpolate(
              f / FPS,
              [0, 3, BRAND_SECONDS - loopAt - 3.5, BRAND_SECONDS - loopAt],
              [0, 0.5, 0.5, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            )
          }
        />
      </Sequence>
      {SFX.map(([at, name, v], i) => (
        <Sequence
          key={i}
          from={Math.round(at * FPS)}
          durationInFrames={2 * FPS}
        >
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={v} />
        </Sequence>
      ))}
    </>
  );
};

export const BrandReel: React.FC = () => (
  <AbsoluteFill style={{ color: "#fafafa" }}>
    <Sound />
    <Stage />
    {SCENES.map(({ len, C }, i) => {
      const last = i === SCENES.length - 1;
      return (
        <Sequence
          key={i}
          from={Math.round(STARTS[i] * FPS)}
          durationInFrames={Math.round((len + (last ? 0 : OVERLAP)) * FPS)}
        >
          <Fx inS={i === 0 ? 0 : OVERLAP} outS={last ? 0 : OVERLAP}>
            <C />
          </Fx>
        </Sequence>
      );
    })}
    <Hud
      chapters={SCENES.map((s, i) => ({ at: STARTS[i], label: s.label }))}
      total={BRAND_SECONDS}
    />
  </AbsoluteFill>
);
