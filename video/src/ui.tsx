import React, {FC, ReactNode} from 'react';
import {AbsoluteFill, interpolate, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {ACCENT, BODY, DISPLAY, ease, LINES, sec, sp, Tone, ToneCtx, useTone} from './theme';

/** One layout hook for both formats. Portrait is 1080x1920, landscape 1920x1080. */
export const useL = () => {
  const {width, height} = useVideoConfig();
  const P = height > width;
  const pad = P ? {l: 72, r: 72, t: 150, b: 500} : {l: 140, r: 140, t: 110, b: 190};
  return {width, height, P, pad, cw: width - pad.l - pad.r, ch: height - pad.t - pad.b};
};

/** Content frame inside the safe margins. */
export const Safe: FC<{children: ReactNode; style?: React.CSSProperties}> = ({children, style}) => {
  const {pad} = useL();
  return (
    <AbsoluteFill style={{paddingLeft: pad.l, paddingRight: pad.r, paddingTop: pad.t, paddingBottom: pad.b, ...style}}>
      {children}
    </AbsoluteFill>
  );
};

/**
 * A timed scene. Local frame starts at 0. Fades in 6 frames, out 8 frames with a slight scale-down
 * so hand-offs read as one continuous move, not a cut.
 */
export const Scene: FC<{from: number; to: number; tone?: Tone; children: ReactNode}> = ({from, to, tone = 'light', children}) => {
  const dur = sec(to) - sec(from);
  return (
    <Sequence from={sec(from)} durationInFrames={dur}>
      <ToneCtx.Provider value={tone}>
        <SceneInner dur={dur}>{children}</SceneInner>
      </ToneCtx.Provider>
    </Sequence>
  );
};
const SceneInner: FC<{dur: number; children: ReactNode}> = ({dur, children}) => {
  const f = useCurrentFrame();
  const inn = interpolate(f, [0, 6], [0, 1], {extrapolateRight: 'clamp'});
  const out = interpolate(f, [dur - 8, dur], [1, 0], {extrapolateLeft: 'clamp'});
  const scale = interpolate(f, [dur - 8, dur], [1, 0.985], {extrapolateLeft: 'clamp'});
  return <AbsoluteFill style={{opacity: Math.min(inn, out), transform: `scale(${scale})`}}>{children}</AbsoluteFill>;
};

/* ---------- logo ---------- */

const MARK_PATH = 'M966 488 L1347 1173 L1228 1173 L966 692 L704 1173 L584 1173 Z';
/** PlotArmour mark, rebuilt as vector from the studio logo. draw = outline progress, fill = solid wipe (bottom up). */
export const Mark: FC<{size: number; color?: string; draw?: number; fill?: number; dashed?: boolean; style?: React.CSSProperties}> = ({
  size,
  color,
  draw = 1,
  fill = 1,
  dashed = false,
  style,
}) => {
  const t = useTone();
  const c = color ?? t.fg;
  const id = React.useId().replace(/:/g, '');
  const vb = {x: 560, y: 470, w: 810, h: 990};
  return (
    <svg width={size * (vb.w / vb.h)} height={size} viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`} style={style}>
      <defs>
        <clipPath id={id}>
          <rect x={vb.x} y={vb.y + vb.h * (1 - fill)} width={vb.w} height={vb.h * fill + 2} />
        </clipPath>
      </defs>
      <g opacity={draw}>
        <path d={MARK_PATH} fill="none" stroke={c} strokeWidth={8} strokeDasharray={dashed ? '26 20' : undefined} strokeLinejoin="round" />
        <rect x={763} y={1365} width={403} height={77} fill="none" stroke={c} strokeWidth={8} strokeDasharray={dashed ? '26 20' : undefined} />
      </g>
      <g clipPath={`url(#${id})`}>
        <path d={MARK_PATH} fill={c} />
        <rect x={763} y={1365} width={403} height={77} fill={c} />
      </g>
    </svg>
  );
};

export const Wordmark: FC<{size: number; color?: string; at?: number}> = ({size, color, at = 0}) => {
  const f = useCurrentFrame();
  const t = useTone();
  const c = color ?? t.fg;
  const word = (txt: string, delay: number, weight: number) => {
    const p = sp(f, at + delay);
    return (
      <span style={{display: 'inline-block', overflow: 'hidden', paddingBottom: size * 0.14, marginBottom: -size * 0.14, verticalAlign: 'bottom'}}>
        <span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 110}%)`, fontWeight: weight}}>{txt}</span>
      </span>
    );
  };
  return (
    <div style={{fontFamily: DISPLAY, fontSize: size, color: c, letterSpacing: '-0.035em', lineHeight: 1.05, whiteSpace: 'nowrap'}}>
      {word('PlotArmour', 0, 600)}
      <span style={{display: 'inline-block', width: size * 0.28}} />
      {word('Studio', 3, 300)}
    </div>
  );
};

/* ---------- type ---------- */

export type HLine = {t: ReactNode; at: number; out?: number; color?: string; weight?: number};

/** Masked line-by-line headline. Each line rises out of a mask. All lines share an exit frame if `out` set. */
export const Headline: FC<{lines: HLine[]; size: number; align?: 'left' | 'center'; style?: React.CSSProperties}> = ({lines, size, align = 'left', style}) => {
  const f = useCurrentFrame();
  const t = useTone();
  return (
    <div style={{fontFamily: DISPLAY, fontSize: size, letterSpacing: '-0.04em', lineHeight: 1.04, textAlign: align, ...style}}>
      {lines.map((l, i) => {
        const p = sp(f, l.at) - (l.out !== undefined ? sp(f, l.out, 9) : 0);
        return (
          <div key={i} style={{overflow: 'hidden', whiteSpace: 'nowrap', paddingBottom: size * 0.22, marginBottom: -size * 0.22}}>
            <div style={{transform: `translateY(${(1 - Math.max(0, p)) * 108}%)`, color: l.color ?? t.fg, fontWeight: l.weight ?? 600}}>{l.t}</div>
          </div>
        );
      })}
    </div>
  );
};

export const Eyebrow: FC<{children: ReactNode; at?: number; accent?: boolean}> = ({children, at = 0, accent = true}) => {
  const f = useCurrentFrame();
  const t = useTone();
  const p = sp(f, at);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 14, opacity: p, transform: `translateY(${(1 - p) * 10}px)`, fontFamily: BODY, fontWeight: 500, fontSize: 24, letterSpacing: '0.16em', textTransform: 'uppercase', color: t.mute}}>
      {accent && <span style={{width: 10, height: 10, borderRadius: 10, background: ACCENT}} />}
      {children}
    </div>
  );
};

/** Burned-in caption of the current voiceover line. Sits in the bottom safe zone. */
export const Captions: FC = () => {
  const f = useCurrentFrame();
  const {P, width, height} = useL();
  const t = useTone();
  const line = LINES.find((l) => f >= sec(l.start) && f < sec(l.end));
  if (!line) return null;
  const local = f - sec(line.start);
  const dur = sec(line.end) - sec(line.start);
  const o = Math.min(interpolate(local, [0, 8], [0, 1], {extrapolateRight: 'clamp'}), interpolate(local, [dur - 8, dur], [1, 0], {extrapolateLeft: 'clamp'}));
  const size = P ? 38 : 32;
  return (
    <div style={{position: 'absolute', left: P ? 72 : 140, right: P ? 72 : 140, bottom: P ? 270 : 78, height: P ? 200 : 110, display: 'flex', alignItems: P ? 'flex-start' : 'flex-end', justifyContent: P ? 'flex-start' : 'center', opacity: o}}>
      <div style={{fontFamily: BODY, fontWeight: 500, fontSize: size, lineHeight: 1.32, letterSpacing: '-0.012em', color: t.fg, textWrap: 'balance' as never, textAlign: P ? 'left' : 'center', maxWidth: P ? width - 144 : 1400}}>
        {line.text}
      </div>
    </div>
  );
};

/** Persistent corner mark. */
export const Corner: FC<{hide?: boolean}> = ({hide}) => {
  const {P, pad} = useL();
  const f = useCurrentFrame();
  const t = useTone();
  const o = interpolate(f, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  if (hide) return null;
  return (
    <div style={{position: 'absolute', left: pad.l, top: P ? 72 : 52, display: 'flex', alignItems: 'center', gap: 16, opacity: o}}>
      <Mark size={34} color={t.fg} />
      <span style={{fontFamily: DISPLAY, fontWeight: 600, fontSize: 24, letterSpacing: '-0.02em', color: t.fg}}>PlotArmour <span style={{fontWeight: 300}}>Studio</span></span>
    </div>
  );
};

/* ---------- small building blocks ---------- */

export const Card: FC<{style?: React.CSSProperties; children?: ReactNode; at?: number; from?: 'up' | 'none'}> = ({style, children, at, from = 'up'}) => {
  const f = useCurrentFrame();
  const t = useTone();
  const p = at === undefined ? 1 : sp(f, at);
  return (
    <div
      style={{
        background: t.card,
        borderRadius: 28,
        boxShadow: t.shadow,
        border: `1px solid ${t.faint}`,
        opacity: p,
        transform: from === 'up' ? `translateY(${(1 - p) * 28}px) scale(${0.97 + 0.03 * p})` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Skeleton bar that grows in. */
export const Bar: FC<{w: number | string; h?: number; at?: number; color?: string; r?: number; style?: React.CSSProperties}> = ({w, h = 14, at = 0, color, r, style}) => {
  const f = useCurrentFrame();
  const t = useTone();
  const p = sp(f, at);
  return <div style={{width: w, height: h, borderRadius: r ?? h / 2, background: color ?? t.line, transform: `scaleX(${p})`, transformOrigin: 'left center', opacity: p, ...style}} />;
};

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const prog = (f: number, a: number, b: number) => ease(clamp01((f - a) / (b - a)));
