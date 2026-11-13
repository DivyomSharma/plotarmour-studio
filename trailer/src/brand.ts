import { loadFont as loadDisplay } from "@remotion/google-fonts/InterTight";
import { loadFont as loadBody } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

// Tokens mirror ../src/index.css (monochrome studio brand). Keep in sync.
export const FPS = 30;
export const W = 1920;
export const H = 1080;
export const WORLD_H = H;

export const c = {
  bg: "#050505",
  card: "#0D0D0D",
  fg: "#FAFAFA",
  muted: "#A1A1A1",
  line: "#1F1F1F",
  dim: "#2E2E2E",
} as const;

export const font = {
  display: loadDisplay("normal", {
    weights: ["500", "700"],
    subsets: ["latin"],
  }).fontFamily,
  body: loadBody("normal", { weights: ["400", "500"], subsets: ["latin"] })
    .fontFamily,
  mono: loadMono("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily,
};

// Source of truth: src/content/data/ventures.ts
export const VENTURES = [
  "Verity",
  "Convoke",
  "Keystone",
  "Candor",
  "Battalion",
] as const;

export const s = (seconds: number) => Math.round(seconds * FPS);

// Scene boundaries in seconds. Beats follow docs/trailer-shoot-script.md.
export const T = {
  open: 0,
  build: 4,
  systems: 10,
  intelligence: 16,
  design: 22,
  experiments: 28,
  ventures: 34,
  clients: 40,
  words: 46,
  collapse: 51,
  endCard: 53.5,
  end: 57,
} as const;

export const TOTAL = s(T.end);
