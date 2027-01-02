import React, {FC, useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender, Html5Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {S1, S2, S3, S4, S5, S6} from './scenes1';
import {S7, S8, S9, S10, S11, S12, S13, S14} from './scenes2';
import {sec, TONES, ToneCtx} from './theme';
import {Captions, Corner} from './ui';

const FONTS: [string, number, string][] = [
  ['Sora', 300, 'sora-latin-300-normal'],
  ['Sora', 400, 'sora-latin-400-normal'],
  ['Sora', 600, 'sora-latin-600-normal'],
  ['Sora', 700, 'sora-latin-700-normal'],
  ['Inter', 300, 'inter-latin-300-normal'],
  ['Inter', 400, 'inter-latin-400-normal'],
  ['Inter', 500, 'inter-latin-500-normal'],
  ['Inter', 600, 'inter-latin-600-normal'],
];

const useFonts = () => {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(
      FONTS.map(([family, weight, file]) => {
        const face = new FontFace(family, `url(${staticFile(`fonts/${file}.woff2`)})`, {weight: String(weight)});
        return face.load().then((f) => document.fonts.add(f));
      }),
    )
      .then(() => continueRender(handle))
      .catch(() => continueRender(handle));
  }, [handle]);
};

export type FilmProps = {voiceover: string | null};

export const Film: FC<FilmProps> = ({voiceover}) => {
  useFonts();
  const f = useCurrentFrame();
  // creative section (00:29–00:38) is the one dark beat; background and chrome cross-fade together
  const dark = interpolate(f, [sec(29) - 2, sec(29) + 8, sec(38) - 2, sec(38) + 8], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const tone = dark > 0.5 ? 'dark' : 'light';
  const hideCorner = (f >= sec(12) && f < sec(15)) || f >= sec(65) || f < sec(0.5);
  return (
    <AbsoluteFill style={{background: TONES.light.bg}}>
      <AbsoluteFill style={{background: TONES.dark.bg, opacity: dark}} />
      <ToneCtx.Provider value={tone}>
        <Corner hide={hideCorner} />
      </ToneCtx.Provider>
      <S1 />
      <S2 />
      <S3 />
      <S4 />
      <S5 />
      <S6 />
      <S7 />
      <S8 />
      <S9 />
      <S10 />
      <S11 />
      <S12 />
      <S13 />
      <S14 />
      <ToneCtx.Provider value={tone}>
        <Captions />
      </ToneCtx.Provider>
      {voiceover ? <Html5Audio src={staticFile(voiceover)} /> : null}
    </AbsoluteFill>
  );
};
