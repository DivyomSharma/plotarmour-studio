import {Easing, spring} from 'remotion';
import {createContext, useContext} from 'react';

export const FPS = 30;
export const sec = (s: number) => Math.round(s * FPS);
export const TOTAL = sec(70);

export const ACCENT = '#FF5A1F';

export const TONES = {
  light: {
    bg: '#F6F6F2',
    fg: '#0E0F12',
    mute: 'rgba(14,15,18,0.42)',
    faint: 'rgba(14,15,18,0.07)',
    line: 'rgba(14,15,18,0.14)',
    card: '#FFFFFF',
    shadow: '0 1px 2px rgba(14,15,18,0.06), 0 18px 48px -12px rgba(14,15,18,0.16)',
  },
  dark: {
    bg: '#0B0B0D',
    fg: '#F6F6F2',
    mute: 'rgba(246,246,242,0.46)',
    faint: 'rgba(246,246,242,0.06)',
    line: 'rgba(246,246,242,0.16)',
    card: '#17171B',
    shadow: '0 1px 2px rgba(0,0,0,0.4), 0 24px 60px -12px rgba(0,0,0,0.6)',
  },
};
export type Tone = keyof typeof TONES;
export const ToneCtx = createContext<Tone>('light');
export const useTone = () => TONES[useContext(ToneCtx)];

export const DISPLAY = "'Sora', 'Inter', sans-serif";
export const BODY = "'Inter', sans-serif";

export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const easeInOut = Easing.bezier(0.45, 0, 0.15, 1);

/** Spring entrance, settles in ~11 frames (<400ms). Returns 0..1. */
export const sp = (frame: number, delay = 0, dur = 11) =>
  spring({
    frame: frame - delay,
    fps: FPS,
    durationInFrames: dur,
    config: {stiffness: 210, damping: 27, mass: 0.85},
  });

/** Voiceover lines. Start/end are the script timecodes; captions and scenes key off these. */
export const LINES: {start: number; end: number; text: string}[] = [
  {start: 0, end: 5, text: 'There’s a big difference between imagining something and actually making it happen.'},
  {start: 5, end: 12, text: 'Ideas are everywhere. What makes the difference is the willingness to build, to experiment, to get things wrong, and to keep going until something works.'},
  {start: 12, end: 15, text: 'That’s the thinking behind PlotArmour Studio.'},
  {start: 15, end: 21, text: 'We work across technology, design, and creative — helping turn ideas into products and experiences that people can actually use.'},
  {start: 21, end: 29, text: 'Sometimes, that means building a website or a digital platform from scratch. Sometimes, it’s developing a product, creating an interface, or figuring out how technology can make a business work better.'},
  {start: 29, end: 31, text: 'And then there’s the creative side of things.'},
  {start: 31, end: 38, text: 'From motion design and product films to launch campaigns and social content, we help businesses communicate what they do in a way that actually connects with people.'},
  {start: 38, end: 43, text: 'We also work with brands right from the beginning — helping them figure out their identity, their positioning, and how they want to show up in the world.'},
  {start: 43, end: 49, text: 'But what makes PlotArmour Studio particularly interesting is that we don’t just build for other businesses. We build our own products, too.'},
  {start: 49, end: 52, text: 'There’s Convoke, bringing events, communities, and opportunities together.'},
  {start: 52, end: 55, text: 'And Verity, business software designed around how businesses actually operate.'},
  {start: 55, end: 59, text: 'Each of these is solving a different problem, but the thinking behind them is the same.'},
  {start: 59, end: 65, text: 'Whether it’s software, AI, automation, design, or creative technology, we believe in understanding the problem first and then building something that genuinely makes sense.'},
  {start: 65, end: 70, text: 'Because at the end of the day, it’s not just about making something look good or getting something out there.'},
];
