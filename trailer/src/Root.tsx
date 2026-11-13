import React from "react";
import { Composition } from "remotion";
import { FPS, H, TOTAL, W } from "./brand";
import { Trailer } from "./Trailer";
import { IFPS, INTERN_FRAMES, InternReel } from "./intern/InternReel";
import { IH, IW } from "./intern/kit";
import { FPS as FPS9, H as H9, W as W9 } from "./reel/bits";
import { BRAND_FRAMES, BrandReel } from "./brand/BrandReel";
import { CH, CW, FPS as BFPS } from "./brand/kit";
import { REEL_FRAMES, StudioReel } from "./reel/Reel";
import {
  OUTRO_FPS,
  OUTRO_FRAMES,
  OUTRO_H,
  OUTRO_W,
  PlotArmourOutro,
} from "./outro/Outro";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Trailer"
      component={Trailer}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={TOTAL}
    />
    {/* Sales & Outreach intern recruiting reel — 4:3 */}
    <Composition
      id="InternReel"
      component={InternReel}
      width={IW}
      height={IH}
      fps={IFPS}
      durationInFrames={INTERN_FRAMES}
    />
    {/* Studio brand reel, 9:16 */}
    <Composition
      id="StudioReel"
      component={StudioReel}
      width={W9}
      height={H9}
      fps={FPS9}
      durationInFrames={REEL_FRAMES}
    />
    {/* Brand reel, 16:9 kinetic motion-graphic film */}
    <Composition
      id="BrandReel"
      component={BrandReel}
      width={CW}
      height={CH}
      fps={BFPS}
      durationInFrames={BRAND_FRAMES}
    />
    {/* Reusable 9:16 sign-off for all PlotArmour reels */}
    <Composition
      id="PlotArmourOutro"
      component={PlotArmourOutro}
      width={OUTRO_W}
      height={OUTRO_H}
      fps={OUTRO_FPS}
      durationInFrames={OUTRO_FRAMES}
    />
  </>
);
