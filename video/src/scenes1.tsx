import React, {FC} from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {ACCENT, BODY, DISPLAY, ease, sp, useTone} from './theme';
import {Bar, Card, Eyebrow, Headline, lerp, Mark, prog, Safe, Scene, useL, Wordmark} from './ui';

const hsize = (P: boolean) => (P ? 116 : 128);

/* ============ 1 · 00:00–00:05  imagining vs making ============ */
export const S1 = () => (
  <Scene from={0} to={5}>
    <S1Body />
  </Scene>
);
const S1Body: FC = () => {
  const f = useCurrentFrame();
  const {P} = useL();
  const t = useTone();
  const hs = hsize(P);
  const outline = sp(f, 4, 14);
  const fill = prog(f, 78, 108);
  const guides = outline * (1 - prog(f, 80, 104));
  const size = P ? 560 : 600;
  return (
    <Safe style={{flexDirection: P ? 'column' : 'row', display: 'flex', alignItems: P ? 'flex-start' : 'center', justifyContent: 'space-between', gap: 40}}>
      {/* headline slot: both states share the same box so the swap stays anchored */}
      <div style={{position: 'relative', width: P ? '100%' : 760, height: hs * 2.2}}>
        <div style={{position: 'absolute', inset: 0}}>
          <Headline size={hs} lines={[{t: 'Imagining', at: 6, out: 70, color: t.mute}, {t: 'something.', at: 9, out: 70, color: t.mute}]} />
        </div>
        <div style={{position: 'absolute', inset: 0}}>
          <Headline size={hs} lines={[{t: 'Making', at: 74}, {t: <>it <span style={{color: ACCENT}}>happen.</span></>, at: 78}]} />
        </div>
      </div>
      <div style={{alignSelf: 'center', position: 'relative', width: size * 0.82, height: size, marginRight: P ? 0 : 20}}>
        {[[-0.1, -0.02], [1.04, -0.02], [-0.1, 1.0], [1.04, 1.0]].map(([x, y], i) => (
          <div key={i} style={{position: 'absolute', left: `${x * 100}%`, top: `${y * 100}%`, width: 26, height: 26, opacity: guides * 0.5, transform: 'translate(-50%,-50%)'}}>
            <div style={{position: 'absolute', left: 12, top: 0, width: 2, height: 26, background: t.fg}} />
            <div style={{position: 'absolute', top: 12, left: 0, height: 2, width: 26, background: t.fg}} />
          </div>
        ))}
        <Mark size={size} draw={outline} fill={fill} dashed={fill < 1} style={{transform: `scale(${1 + 0.02 * Math.sin(prog(f, 100, 130) * Math.PI)})`}} />
      </div>
    </Safe>
  );
};

/* ============ 2 · 00:05–00:12  ideas → build / experiment / fail / keep going ============ */
type Shape = {kind: 'circle' | 'square' | 'tri' | 'plus'; x: number; y: number; s: number; ph: number; gx: number; gy: number};
const SHAPES: Shape[] = Array.from({length: 18}, (_, i) => ({
  kind: (['circle', 'square', 'tri', 'plus'] as const)[i % 4],
  x: random(`x${i}`),
  y: random(`y${i}`),
  s: 46 + random(`s${i}`) * 52,
  ph: random(`p${i}`) * 6.28,
  gx: (i % 6) / 5,
  gy: Math.floor(i / 6) / 2,
}));
const ShapeSvg: FC<{k: Shape['kind']; s: number; c: string; w?: number; fillC?: string}> = ({k, s, c, w = 3, fillC = 'none'}) => (
  <svg width={s} height={s} viewBox="0 0 100 100" fill={fillC} stroke={c} strokeWidth={w * (100 / s)} strokeLinejoin="round" strokeLinecap="round">
    {k === 'circle' && <circle cx="50" cy="50" r="42" />}
    {k === 'square' && <rect x="10" y="10" width="80" height="80" rx="8" />}
    {k === 'tri' && <path d="M50 8 L94 88 H6 Z" />}
    {k === 'plus' && <path d="M50 8 V92 M8 50 H92" />}
  </svg>
);

export const S2 = () => (
  <Scene from={5} to={12}>
    <S2Body />
  </Scene>
);
const S2Body: FC = () => {
  const f = useCurrentFrame();
  const {P, cw, ch} = useL();
  const t = useTone();
  const hs = hsize(P);
  const snap = prog(f, 166, 184); // shapes settle into a grid when it works
  const steps = [
    {label: 'Build', at: 74, icon: 'build'},
    {label: 'Experiment', at: 98, icon: 'exp'},
    {label: 'Get it wrong', at: 120, icon: 'x'},
    {label: 'Keep going', at: 142, icon: 'loop'},
  ];
  const works = sp(f, 176);
  const headAt = 3;
  return (
    <>
      {/* ambient idea field, background layer */}
      <Safe>
        <div style={{position: 'relative', width: '100%', height: '100%'}}>
          {SHAPES.map((s, i) => {
            const driftX = Math.sin(f / 70 + s.ph) * 14;
            const driftY = Math.cos(f / 60 + s.ph) * 14;
            const rx = s.x * cw;
            const ry = s.y * ch;
            const gx = s.gx * (cw - 80) + 40;
            const gy = P ? ch * 0.52 + s.gy * 130 : ch * 0.5 + s.gy * 130;
            const x = lerp(rx + driftX, gx, snap);
            const y = lerp(ry + driftY, gy, snap);
            const appear = sp(f, 2 + i * 1.2);
            const dim = f > 166 ? 0.6 : 0.16;
            return (
              <div key={i} style={{position: 'absolute', left: x, top: y, opacity: appear * (f < 70 ? 0.55 : dim), transform: `translate(-50%,-50%) scale(${lerp(1, 0.62, snap)}) rotate(${Math.sin(f / 90 + s.ph) * 8 * (1 - snap)}deg)`}}>
                <ShapeSvg k={s.kind} s={s.s} c={snap > 0.5 ? ACCENT : t.fg} fillC={snap > 0.9 && i % 5 === 0 ? ACCENT : 'none'} />
              </div>
            );
          })}
        </div>
      </Safe>
      <Safe style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
        <div style={{position: 'relative', height: hs * 2.2}}>
          <Headline size={hs} lines={[{t: 'Ideas are', at: headAt, out: 70}, {t: 'everywhere.', at: headAt + 3, out: 70}]} style={{position: 'absolute', inset: 0}} />
          <Headline size={hs} lines={[{t: 'Keep', at: 76, out: 164, color: t.fg}, {t: 'going.', at: 80, out: 164}]} style={{position: 'absolute', inset: 0}} />
          <Headline size={hs} lines={[{t: 'Until it', at: 170}, {t: <span style={{color: ACCENT}}>works.</span>, at: 174}]} style={{position: 'absolute', inset: 0}} />
        </div>
        {/* loop of steps */}
        <div style={{display: 'flex', flexDirection: P ? 'column' : 'row', gap: 16, opacity: 1 - sp(f, 164, 8)}}>
          {steps.map((s, i) => {
            const p = sp(f, s.at);
            const active = f >= s.at && (i === steps.length - 1 || f < steps[i + 1].at);
            const wrong = s.icon === 'x';
            return (
              <div key={s.label} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '20px 28px', borderRadius: 24, background: active ? t.fg : 'transparent', border: `2px solid ${active ? t.fg : t.line}`, color: active ? t.bg : t.fg, opacity: p, transform: `translateY(${(1 - p) * 20}px)`, fontFamily: DISPLAY, fontWeight: 600, fontSize: P ? 44 : 40, letterSpacing: '-0.03em'}}>
                <StepIcon kind={s.icon} c={active ? ACCENT : t.mute} />
                {s.label}
              </div>
            );
          })}
        </div>
      </Safe>
    </>
  );
};
const StepIcon: FC<{kind: string; c: string}> = ({kind, c}) => (
  <svg width={40} height={40} viewBox="0 0 40 40" fill="none" stroke={c} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
    {kind === 'build' && <path d="M6 30 L16 20 M14 12 a8 8 0 0 1 12 -4 l-5 5 l4 4 l5 -5 a8 8 0 0 1 -4 12 l-12 12 a3 3 0 0 1 -4 -4 z" />}
    {kind === 'exp' && <path d="M15 6 H25 M17 6 V16 L8 32 a3 3 0 0 0 3 4 H29 a3 3 0 0 0 3 -4 L23 16 V6" />}
    {kind === 'x' && <path d="M10 10 L30 30 M30 10 L10 30" />}
    {kind === 'loop' && <path d="M32 20 a12 12 0 1 1 -4 -9 M30 5 V12 H23" />}
  </svg>
);

/* ============ 3 · 00:12–00:15  PlotArmour Studio reveal ============ */
export const S3 = () => (
  <Scene from={12} to={15}>
    <S3Body />
  </Scene>
);
const S3Body: FC = () => {
  const f = useCurrentFrame();
  const {P} = useL();
  const t = useTone();
  const fill = prog(f, 0, 14);
  const rule = sp(f, 18, 14);
  return (
    <Safe style={{display: 'flex', flexDirection: P ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: P ? 56 : 80}}>
      <div style={{transform: `scale(${lerp(0.9, 1, sp(f, 0, 12))})`}}>
        <Mark size={P ? 330 : 300} fill={fill} draw={1} />
      </div>
      <div>
        <Wordmark size={P ? 98 : 128} at={8} />
        <div style={{height: 6, marginTop: 26, width: `${rule * 100}%`, background: ACCENT, borderRadius: 3}} />
        <div style={{marginTop: 22, fontFamily: BODY, fontSize: 28, letterSpacing: '0.2em', textTransform: 'uppercase', color: t.mute, opacity: sp(f, 22)}}>Technology · Design · Creative</div>
      </div>
    </Safe>
  );
};

/* ============ 4 · 00:15–00:21  three disciplines merge into one product ============ */
export const S4 = () => (
  <Scene from={15} to={21}>
    <S4Body />
  </Scene>
);
const S4Body: FC = () => {
  const f = useCurrentFrame();
  const {P, cw, ch} = useL();
  const t = useTone();
  const hs = hsize(P) * 0.92;
  const merge = prog(f, 108, 134);
  const pillars = [
    {label: 'Technology', at: 14, icon: 'code'},
    {label: 'Design', at: 36, icon: 'pen'},
    {label: 'Creative', at: 58, icon: 'play'},
  ];
  const cardW = P ? cw : (cw - 80) / 3;
  const cardH = P ? 190 : 330;
  const stackH = P ? cardH * 3 + 40 : cardH;
  return (
    <Safe style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
      <div style={{position: 'relative', height: hs * (P ? 3.3 : 2.2)}}>
        <Headline size={hs} style={{position: 'absolute', inset: 0}} lines={[{t: 'Technology,', at: 12, out: 100}, {t: 'design, creative.', at: 16, out: 100}]} />
        <Headline size={hs} style={{position: 'absolute', inset: 0}} lines={P ? [{t: 'Ideas into', at: 112}, {t: 'products', at: 115}, {t: <span style={{color: ACCENT}}>people use.</span>, at: 118}] : [{t: 'Ideas into', at: 112}, {t: <>products <span style={{color: ACCENT}}>people use.</span></>, at: 116}]} />
      </div>
      <div style={{position: 'relative', height: stackH}}>
        {pillars.map((p, i) => {
          const a = sp(f, p.at);
          const ox = P ? 0 : i * (cardW + 40);
          const oy = P ? i * (cardH + 20) : 0;
          const cx = P ? 0 : cw / 2 - cardW / 2;
          const cy = P ? stackH / 2 - cardH / 2 : 0;
          const x = lerp(ox, cx, merge);
          const y = lerp(oy, cy, merge);
          return (
            <div key={p.label} style={{position: 'absolute', left: x, top: y, width: cardW, height: cardH, opacity: a * (1 - merge * 0.999), transform: `translateY(${(1 - a) * 30}px) scale(${lerp(1, 0.86, merge)})`}}>
              <Card style={{width: '100%', height: '100%', display: 'flex', flexDirection: P ? 'row' : 'column', alignItems: P ? 'center' : 'flex-start', justifyContent: P ? 'flex-start' : 'space-between', gap: 24, padding: 34}}>
                <PillarIcon kind={p.icon} c={t.fg} />
                <div style={{fontFamily: DISPLAY, fontWeight: 600, fontSize: P ? 54 : 46, letterSpacing: '-0.035em', color: t.fg}}>{p.label}</div>
              </Card>
            </div>
          );
        })}
        {/* the merged product: one calm app surface */}
        <div style={{position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%,-50%) scale(${lerp(0.86, 1, merge)})`, opacity: merge, width: P ? cw : Math.min(cw, 980), height: P ? stackH : cardH + 40}}>
          <AppSurface at={116} />
        </div>
      </div>
    </Safe>
  );
};
const PillarIcon: FC<{kind: string; c: string}> = ({kind, c}) => (
  <svg width={84} height={84} viewBox="0 0 84 84" fill="none" stroke={c} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round">
    {kind === 'code' && <path d="M30 24 L12 42 L30 60 M54 24 L72 42 L54 60 M48 16 L36 68" />}
    {kind === 'pen' && <path d="M14 70 L18 52 L52 18 a8 8 0 0 1 12 0 l2 2 a8 8 0 0 1 0 12 L32 66 Z M46 24 L60 38" />}
    {kind === 'play' && <><rect x="10" y="16" width="64" height="52" rx="12" /><path d="M35 30 L55 42 L35 54 Z" fill={c} /></>}
  </svg>
);
export const AppSurface: FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const t = useTone();
  return (
    <Card style={{width: '100%', height: '100%', padding: 34, display: 'flex', gap: 30}}>
      <div style={{width: '26%', display: 'flex', flexDirection: 'column', gap: 16}}>
        <Mark size={44} />
        {[0, 1, 2, 3].map((i) => <Bar key={i} w={i === 1 ? '100%' : '70%'} h={18} at={at + 4 + i * 3} color={i === 1 ? ACCENT : t.line} />)}
      </div>
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 18}}>
        <Bar w="50%" h={26} at={at + 2} color={t.fg} />
        <div style={{display: 'flex', gap: 16, flex: 1}}>
          {[0, 1].map((i) => (
            <div key={i} style={{flex: 1, borderRadius: 18, background: t.faint, display: 'flex', alignItems: 'flex-end', gap: 10, padding: 18}}>
              {[0.4, 0.7, 0.5, 0.9, 0.65].map((h, j) => (
                <div key={j} style={{flex: 1, height: `${h * 100 * sp(f, at + 8 + j * 2 + i * 4)}%`, background: j === 3 && i === 0 ? ACCENT : t.line, borderRadius: 6}} />
              ))}
            </div>
          ))}
        </div>
        <Bar w="85%" h={14} at={at + 14} />
      </div>
    </Card>
  );
};

/* ============ 5 · 00:21–00:29  websites → interfaces → business systems ============ */
export const S5 = () => (
  <Scene from={21} to={29}>
    <S5Body />
  </Scene>
);
const S5Body: FC = () => {
  const f = useCurrentFrame();
  const {P, cw} = useL();
  const t = useTone();
  const hs = hsize(P) * (P ? 0.84 : 0.74);
  const stageA = 1 - prog(f, 100, 112);
  const stageB = prog(f, 104, 116) * (1 - prog(f, 172, 184));
  const stageC = prog(f, 176, 188);
  const w = P ? cw : cw - 680;
  const h = P ? 760 : 620;
  return (
    <Safe style={{display: 'flex', flexDirection: P ? 'column' : 'row', justifyContent: 'space-between', alignItems: P ? 'stretch' : 'center', gap: 40}}>
      <div style={{position: 'relative', width: P ? '100%' : 620, height: hs * 3.4}}>
        <Headline size={hs} style={{position: 'absolute', inset: 0}} lines={[{t: 'Websites', at: 6, out: 98}, {t: 'and digital', at: 9, out: 98}, {t: 'platforms.', at: 12, out: 98}]} />
        <Headline size={hs} style={{position: 'absolute', inset: 0}} lines={[{t: 'Products', at: 106, out: 168}, {t: 'and', at: 109, out: 168}, {t: 'interfaces.', at: 112, out: 168}]} />
        <Headline size={hs} style={{position: 'absolute', inset: 0}} lines={[{t: 'Technology', at: 178}, {t: 'that works', at: 181}, {t: <span style={{color: ACCENT}}>for business.</span>, at: 184}]} />
      </div>
      <Card at={2} from="up" style={{width: w, height: h, borderRadius: 32, overflow: 'hidden', flexShrink: 0}}>
        <div style={{height: 64, display: 'flex', alignItems: 'center', gap: 10, padding: '0 24px', borderBottom: `1px solid ${t.faint}`}}>
          {[0, 1, 2].map((i) => <span key={i} style={{width: 14, height: 14, borderRadius: 14, background: t.line}} />)}
          <div style={{marginLeft: 20, flex: 1, maxWidth: 420, height: 28, borderRadius: 14, background: t.faint}} />
        </div>
        <div style={{position: 'relative', width: '100%', height: h - 64}}>
          <div style={{position: 'absolute', inset: 0, opacity: stageA}}><WireSite /></div>
          <div style={{position: 'absolute', inset: 0, opacity: stageB}}><Components /></div>
          <div style={{position: 'absolute', inset: 0, opacity: stageC}}><Workflow /></div>
        </div>
      </Card>
    </Safe>
  );
};
const WireSite: FC = () => {
  const t = useTone();
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', inset: 0, padding: 30, display: 'flex', flexDirection: 'column', gap: 24}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <Mark size={36} />
        <div style={{display: 'flex', gap: 14}}>{[0, 1, 2].map((i) => <Bar key={i} w={70} h={14} at={14 + i * 3} />)}</div>
      </div>
      <div style={{display: 'flex', gap: 30, flex: 1.3}}>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'center'}}>
          <Bar w="92%" h={34} at={24} color={t.fg} />
          <Bar w="68%" h={34} at={28} color={t.fg} />
          <Bar w="80%" h={14} at={34} />
          <Bar w="58%" h={14} at={37} />
          <Bar w={150} h={46} r={23} at={42} color={ACCENT} style={{marginTop: 10}} />
        </div>
        <div style={{flex: 1, borderRadius: 24, background: t.faint, transform: `scale(${sp(f, 30)})`, position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', right: -40, bottom: -40, width: 200, height: 200, borderRadius: 200, border: `4px solid ${t.line}`}} />
          <div style={{position: 'absolute', left: 36, top: 36, width: 90, height: 90, borderRadius: 18, background: t.line}} />
        </div>
      </div>
      <div style={{display: 'flex', gap: 20, flex: 0.8}}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{flex: 1, borderRadius: 20, background: t.faint, padding: 20, display: 'flex', flexDirection: 'column', gap: 12, transform: `translateY(${(1 - sp(f, 52 + i * 5)) * 30}px)`, opacity: sp(f, 52 + i * 5)}}>
            <div style={{width: 40, height: 40, borderRadius: 12, background: i === 1 ? ACCENT : t.line}} />
            <Bar w="80%" h={12} at={0} />
            <Bar w="55%" h={12} at={0} />
          </div>
        ))}
      </div>
    </div>
  );
};
const Components: FC = () => {
  const f = useCurrentFrame();
  const t = useTone();
  const a = (d: number) => sp(f, 108 + d);
  const toggle = prog(f, 130, 142);
  const slider = prog(f, 126, 156);
  const check = prog(f, 146, 156);
  return (
    <div style={{position: 'absolute', inset: 0, padding: 34, display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr 1fr', gap: 24, alignItems: 'center'}}>
      <div style={{opacity: a(0), transform: `translateY(${(1 - a(0)) * 20}px)`, display: 'flex', gap: 14}}>
        <div style={{padding: '18px 34px', borderRadius: 40, background: ACCENT, color: '#fff', fontFamily: BODY, fontWeight: 600, fontSize: 28}}>Get started</div>
        <div style={{padding: '18px 34px', borderRadius: 40, border: `2px solid ${t.line}`, color: t.fg, fontFamily: BODY, fontWeight: 500, fontSize: 28}}>Learn more</div>
      </div>
      <div style={{opacity: a(4), display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{width: 96, height: 54, borderRadius: 54, background: toggle > 0.5 ? ACCENT : t.line, position: 'relative', transition: 'none'}}>
          <div style={{position: 'absolute', top: 5, left: 5 + toggle * 42, width: 44, height: 44, borderRadius: 44, background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,.2)'}} />
        </div>
        <span style={{fontFamily: BODY, fontSize: 28, color: t.fg, fontWeight: 500}}>Live</span>
      </div>
      <div style={{opacity: a(8), height: 70, borderRadius: 18, border: `2px solid ${t.line}`, display: 'flex', alignItems: 'center', padding: '0 22px', gap: 12}}>
        <span style={{fontFamily: BODY, fontSize: 28, color: t.fg, fontWeight: 500}}>Search</span>
        <span style={{width: 3, height: 34, background: ACCENT, opacity: Math.floor(f / 8) % 2}} />
      </div>
      <div style={{opacity: a(12), display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{width: 44, height: 44, borderRadius: 12, border: `3px solid ${check > 0.4 ? ACCENT : t.line}`, background: check > 0.4 ? ACCENT : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width={26} height={26} viewBox="0 0 26 26" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round"><path d="M5 13 L11 19 L21 7" strokeDasharray={30} strokeDashoffset={30 * (1 - check)} /></svg>
        </div>
        <span style={{fontFamily: BODY, fontSize: 28, color: t.fg, fontWeight: 500}}>Looks right</span>
      </div>
      <div style={{opacity: a(16), gridColumn: '1 / span 2'}}>
        <div style={{height: 10, borderRadius: 10, background: t.line, position: 'relative'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${slider * 78}%`, background: t.fg, borderRadius: 10}} />
          <div style={{position: 'absolute', top: -13, left: `calc(${slider * 78}% - 18px)`, width: 36, height: 36, borderRadius: 36, background: '#fff', border: `3px solid ${t.fg}`}} />
        </div>
      </div>
      <div style={{opacity: a(20), gridColumn: '1 / span 2', display: 'flex', gap: 14}}>
        {['Overview', 'Design', 'Build', 'Ship'].map((x, i) => <div key={x} style={{padding: '12px 26px', borderRadius: 40, background: i === 2 ? t.fg : t.faint, color: i === 2 ? t.bg : t.mute, fontFamily: BODY, fontWeight: 500, fontSize: 26}}>{x}</div>)}
      </div>
    </div>
  );
};
const Workflow: FC = () => {
  const f = useCurrentFrame();
  const {P} = useL();
  const t = useTone();
  const labels = ['Request', 'AI', 'Automation', 'Done'];
  // nodes along a gentle diagonal
  const pts = P
    ? [[0.2, 0.12], [0.72, 0.34], [0.26, 0.58], [0.74, 0.84]]
    : [[0.1, 0.3], [0.37, 0.62], [0.64, 0.3], [0.9, 0.62]];
  const W = 100;
  const travel = ((f - 186) / 50) % 1;
  const seg = Math.min(2, Math.floor(clampT(travel) * 3));
  const lt = clampT(travel) * 3 - seg;
  const A = pts[seg], B = pts[seg + 1];
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <svg viewBox={`0 0 ${W} ${W}`} preserveAspectRatio="none" style={{position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible'}}>
        {pts.slice(0, -1).map((p, i) => {
          const q = pts[i + 1];
          const d = prog(f, 186 + i * 8, 200 + i * 8);
          return <line key={i} x1={p[0] * W} y1={p[1] * W} x2={lerp(p[0], q[0], d) * W} y2={lerp(p[1], q[1], d) * W} stroke={t.line} strokeWidth={0.5} vectorEffect="non-scaling-stroke" style={{strokeWidth: 4}} />;
        })}
      </svg>
      {f > 214 && <div style={{position: 'absolute', left: `${lerp(A[0], B[0], lt) * 100}%`, top: `${lerp(A[1], B[1], lt) * 100}%`, width: 22, height: 22, borderRadius: 22, background: ACCENT, transform: 'translate(-50%,-50%)', boxShadow: `0 0 0 8px rgba(255,90,31,.18)`}} />}
      {pts.map((p, i) => {
        const a = sp(f, 182 + i * 8);
        const last = i === 3;
        return (
          <div key={i} style={{position: 'absolute', left: `${p[0] * 100}%`, top: `${p[1] * 100}%`, transform: `translate(-50%,-50%) scale(${lerp(0.8, 1, a)})`, opacity: a, padding: '20px 30px', borderRadius: 22, background: last ? ACCENT : t.card, color: last ? '#fff' : t.fg, border: `2px solid ${last ? ACCENT : t.line}`, fontFamily: DISPLAY, fontWeight: 600, fontSize: 32, letterSpacing: '-0.02em', whiteSpace: 'nowrap'}}>{labels[i]}</div>
        );
      })}
    </div>
  );
};
const clampT = (x: number) => Math.max(0, Math.min(0.9999, x));

/* ============ 6 · 00:29–00:31  transition beat, dark ============ */
export const S6 = () => (
  <Scene from={29} to={31} tone="dark">
    <S6Body />
  </Scene>
);
const S6Body: FC = () => {
  const {P} = useL();
  const t = useTone();
  const hs = hsize(P) * 1.08;
  return (
    <Safe style={{display: 'flex', alignItems: 'center'}}>
      <Headline size={hs} lines={[{t: 'And then,', at: 2, color: t.mute, weight: 400}, {t: <>the <span style={{color: ACCENT}}>creative</span></>, at: 6}, {t: 'side.', at: 10}]} />
    </Safe>
  );
};
