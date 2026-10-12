# PlotArmour Studio film (Remotion)

70s brand film, two formats from one composition: `PlotArmour-9x16` (1080x1920) and `PlotArmour-16x9` (1920x1080), 30fps.
Timing follows the voiceover timecodes in `src/theme.ts` (`LINES`); scenes live in `src/scenes1.tsx` and `src/scenes2.tsx`.

```bash
cd video && npm i
npm run studio                                                    # preview
npx remotion render src/index.ts PlotArmour-16x9 out/16x9.mp4
npx remotion render src/index.ts PlotArmour-9x16 out/9x16.mp4
# with a recorded voiceover (put it in public/, timed to the script):
npx remotion render src/index.ts PlotArmour-9x16 out/9x16.mp4 --props='{"voiceover":"vo.mp3"}'
```

`remotion.config.ts` points at the sandbox's headless Chromium; remove `setBrowserExecutable` on a normal machine.
Rendered files are in `exports/`.
