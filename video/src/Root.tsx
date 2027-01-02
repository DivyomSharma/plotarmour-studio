import React from 'react';
import {Composition} from 'remotion';
import {Film, FilmProps} from './Film';
import {FPS, TOTAL} from './theme';

const defaultProps: FilmProps = {voiceover: null};

export const Root: React.FC = () => (
  <>
    <Composition id="PlotArmour-9x16" component={Film} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} defaultProps={defaultProps} />
    <Composition id="PlotArmour-16x9" component={Film} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} defaultProps={defaultProps} />
  </>
);
