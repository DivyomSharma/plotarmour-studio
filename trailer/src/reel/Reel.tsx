import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
} from "remotion";
import { Fx, Stage } from "../intern/kit";
import { FPS } from "./bits";
import {
  S1Open,
  S2Bridge,
  S3Ident,
  S4Web,
  S5Motion,
} from "./scenes1";
import {
  ProductScene,
  S10Final,
  S6Brand,
  S8Across,
  S9Hero,
} from "./scenes2";

const OVERLAP = 0.5;

const P1 = () => <ProductScene i={0} />;
const P2 = () => <ProductScene i={1} />;
const P3 = () => <ProductScene i={2} />;

type Scene = { len: number; C: React.FC };

export const SCENES: Scene[] = [
  { len: 6.6, C: S1Open },
  { len: 4.6, C: S2Bridge },
  { len: 4.8, C: S3Ident },
  { len: 8.0, C: S4Web },
  { len: 7.6, C: S5Motion },
  { len: 6.6, C: S6Brand },
  { len: 4.4, C: P1 },
  { len: 4.4, C: P2 },
  { len: 4.8, C: P3 },
  { len: 7.0, C: S8Across },
  { len: 7.0, C: S9Hero },
  { len: 8.0, C: S10Final },
];

export const STARTS = SCENES.reduce<number[]>(
  (a, _s, i) => [...a, i === 0 ? 0 : a[i - 1] + SCENES[i - 1].len],
  [],
);
export const REEL_SECONDS = SCENES.reduce((n, s) => n + s.len, 0);
export const REEL_FRAMES = Math.round(REEL_SECONDS * FPS);

/** Synthesised UI sounds (public/sfx): [seconds, file, volume]. */
const SFX: [number, string, number][] = [
  [0.1, "hit", 0.4],
  ...STARTS.slice(1).map((s): [number, string, number] => [s - 0.2, "whoosh", 0.4]),
  [STARTS[2] + 0.8, "hit", 0.55],
  [STARTS[11] + 4.3, "hit", 0.6],
  [STARTS[11] + 5.3, "chime", 0.4],
];

const Sound: React.FC = () => (
  <>
    <Audio
      src={staticFile("music.mp3")}
      volume={(f) =>
        interpolate(
          f,
          [0, 1.5 * FPS, (REEL_SECONDS - 3.5) * FPS, REEL_SECONDS * FPS],
          [0, 0.5, 0.5, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        )
      }
    />
    {SFX.map(([at, name, v], i) => (
      <Sequence key={i} from={Math.round(at * FPS)} durationInFrames={2 * FPS}>
        <Audio src={staticFile(`sfx/${name}.wav`)} volume={v} />
      </Sequence>
    ))}
  </>
);

export const StudioReel: React.FC = () => (
  <AbsoluteFill>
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
  </AbsoluteFill>
);
