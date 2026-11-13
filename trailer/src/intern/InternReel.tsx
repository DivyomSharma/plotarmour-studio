import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
} from "remotion";
import { Fx, Hud, Stage, type Chapter } from "./kit";
import { S1Hook, S2Turn, S3Role, S4Pipeline } from "./scenes-a";
import { S5Make, S6Paid, S7Proof, S8Fit, S9End } from "./scenes-b";

/** Render fps. Everything else is authored in seconds. */
export const IFPS = 60;

const OVERLAP = 0.6;

type Scene = { at: number; len: number; label: string; C: React.FC };

/* Beats follow the script's read pace (~2.7 words/s) so a voice-over can be
   laid on later without re-timing. */
const SCENES: Scene[] = [
  { at: 0.0, len: 8.4, label: "The problem", C: S1Hook },
  { at: 8.4, len: 4.4, label: "The difference", C: S2Turn },
  { at: 12.8, len: 8.2, label: "The role", C: S3Role },
  { at: 21.0, len: 10.0, label: "The work", C: S4Pipeline },
  { at: 31.0, len: 9.0, label: "The studio", C: S5Make },
  { at: 40.0, len: 6.2, label: "The pay", C: S6Paid },
  { at: 46.2, len: 5.8, label: "The proof", C: S7Proof },
  { at: 52.0, len: 7.8, label: "The fit", C: S8Fit },
  { at: 59.8, len: 9.0, label: "Apply", C: S9End },
];

export const INTERN_TOTAL_S = 68.8;
export const INTERN_FRAMES = Math.round(INTERN_TOTAL_S * IFPS);

const CHAPTERS: Chapter[] = SCENES.map((s) => ({ at: s.at, label: s.label }));

/* UI sounds are synthesised (public/sfx) so there is nothing to license.
   [global seconds, file, volume] */
const SFX: [number, string, number][] = [
  [0.15, "hit", 0.35],
  // scene transitions
  ...[8.25, 12.65, 20.85, 30.85, 39.85, 46.05, 51.85, 59.65].map(
    (s): [number, string, number] => [s, "whoosh", 0.4],
  ),
  [8.75, "hit", 0.5],
  [60.4, "hit", 0.5],
  // 01 checklist
  [4.55, "tick", 0.45],
  [5.05, "tick", 0.45],
  [5.55, "tick", 0.45],
  [6.05, "tick", 0.45],
  // 03 / 04 / 05 clicks and messages
  [18.65, "tick", 0.5],
  [23.0, "tick", 0.5],
  [25.15, "tick", 0.5],
  [25.3, "pop", 0.4],
  [25.65, "pop_low", 0.4],
  [26.45, "pop", 0.4],
  [27.0, "pop_low", 0.4],
  [28.65, "chime", 0.35],
  [29.5, "chime", 0.45],
  [37.35, "tick", 0.5],
  // 06 bars and the close
  ...[0, 1, 2, 3, 4, 5].map((i): [number, string, number] => [
    41.4 + i * 0.3,
    "tick",
    0.22,
  ]),
  [44.0, "chime", 0.4],
  // 07 documents
  [47.1, "pop", 0.4],
  [48.6, "pop", 0.4],
  [51.05, "chime", 0.4],
  // 08 fit
  [52.9, "tick", 0.5],
  [54.05, "tick", 0.5],
  [55.2, "tick", 0.5],
  [56.3, "pop_low", 0.45],
  [56.75, "pop_low", 0.45],
  [57.2, "pop_low", 0.45],
  [57.7, "chime", 0.5],
  // 09 CTA click
  [63.4, "tick", 0.5],
];

const Sound: React.FC = () => (
  <>
    <Audio
      src={staticFile("music.mp3")}
      volume={(f) =>
        interpolate(
          f,
          [0, 1.5 * IFPS, (INTERN_TOTAL_S - 3.5) * IFPS, INTERN_TOTAL_S * IFPS],
          [0, 0.5, 0.5, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        )
      }
    />
    {SFX.map(([at, name, v], i) => (
      <Sequence
        key={i}
        from={Math.round(at * IFPS)}
        durationInFrames={Math.round(2 * IFPS)}
      >
        <Audio src={staticFile(`sfx/${name}.wav`)} volume={v} />
      </Sequence>
    ))}
  </>
);

export const InternReel: React.FC = () => (
  <AbsoluteFill>
    <Sound />
    <Stage />
    {SCENES.map(({ at, len, C }, i) => {
      const last = i === SCENES.length - 1;
      const dur = Math.round((len + (last ? 0 : OVERLAP)) * IFPS);
      return (
        <Sequence key={at} from={Math.round(at * IFPS)} durationInFrames={dur}>
          <Fx inS={i === 0 ? 0 : OVERLAP} outS={last ? 0 : OVERLAP}>
            <C />
          </Fx>
        </Sequence>
      );
    })}
    <Hud chapters={CHAPTERS} total={INTERN_TOTAL_S} />
  </AbsoluteFill>
);
