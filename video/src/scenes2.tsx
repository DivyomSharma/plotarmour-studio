import React, {FC} from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {ACCENT, BODY, DISPLAY, sp, useTone} from './theme';
import {Bar, Card, Headline, lerp, Mark, prog, Safe, Scene, useL, Wordmark} from './ui';

const hsize = (P: boolean) => (P ? 116 : 128);

/* ============ 7 · 00:31–00:38  creative services, dark ============ */
export const S7 = () => (
  <Scene from={31} to={38} tone="dark">
    <S7Body />
  </Scene>
);
const TILES = [
  {name: 'Motion design', a: 18, b: 66},
  {name: 'Product films', a: 66, b: 114},
  {name: 'Launch campaigns', a: 114, b: 160},
  {name: 'Social content', a: 160, b: 210},
];
const S7Body: FC = () => {
  const f = useCurrentFrame();
  const {P, cw} = useL();
  const t = useTone();
  const hs = hsize(P) * 0.84;
  const gap = 24;
  const tw = P ? (cw - gap) / 2 : (cw - gap * 3) / 4;
  const th = P ? 400 : 560;
  return (
    <Safe style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
      <Headline size={hs} lines={[{t: 'Made to', at: 3}, {t: <span style={{color: ACCENT}}>connect.</span>, at: 6}]} />
      <div style={{display: 'flex', flexWrap: 'wrap', gap}}>
        {TILES.map((tile, i) => {
          const enter = sp(f, 8 + i * 3);
          const active = f >= tile.a && f < tile.b;
          const focus = active ? 1 : 0;
          const local = f - tile.a;
          return (
            <div key={tile.name} style={{width: tw, height: th, borderRadius: 28, background: t.card, border: `2px solid ${active ? ACCENT : t.faint}`, boxShadow: t.shadow, padding: 26, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', opacity: enter * (active ? 1 : 0.4), transform: `translateY(${(1 - enter) * 30}px) scale(${lerp(1, 1.025, focus)})`, overflow: 'hidden'}}>
              <div style={{flex: 1, position: 'relative'}}>
                {i === 0 && <MotionViz f={f} active={active} local={local} />}
                {i === 1 && <FilmViz active={active} local={local} />}
                {i === 2 && <LaunchViz active={active} local={local} />}
                {i === 3 && <SocialViz active={active} local={local} />}
              </div>
              <div style={{fontFamily: DISPLAY, fontWeight: 600, fontSize: P ? 38 : 34, letterSpacing: '-0.03em', color: t.fg}}>{tile.name}</div>
            </div>
          );
        })}
      </div>
    </Safe>
  );
};
const MotionViz: FC<{f: number; active: boolean; local: number}> = ({active, local, f}) => {
  const t = useTone();
  const play = active ? prog(local, 0, 40) : 0.2;
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 22}}>
      {[0.5, 0.8, 0.35].map((w, i) => (
        <div key={i} style={{position: 'relative', height: 26, borderRadius: 13, background: t.faint}}>
          <div style={{position: 'absolute', left: `${i * 12}%`, width: `${w * 70}%`, top: 0, bottom: 0, borderRadius: 13, background: i === 1 ? ACCENT : t.line}} />
          {[0.2, 0.55, 0.85].map((k, j) => <span key={j} style={{position: 'absolute', left: `${k * 100}%`, top: 4, width: 18, height: 18, background: t.fg, transform: 'rotate(45deg) scale(.8)', opacity: 0.8}} />)}
        </div>
      ))}
      <div style={{position: 'absolute', left: `${play * 92}%`, top: -4, bottom: -4, width: 3, background: ACCENT, borderRadius: 2}} />
    </div>
  );
};
const FilmViz: FC<{active: boolean; local: number}> = ({active, local}) => {
  const t = useTone();
  const p = active ? prog(local, 0, 40) : 0.3;
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16}}>
      <div style={{aspectRatio: '16/9', borderRadius: 14, background: t.faint, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: '14%', background: t.bg}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: '14%', background: t.bg}} />
        <div style={{width: 0, height: 0, borderTop: '22px solid transparent', borderBottom: '22px solid transparent', borderLeft: `36px solid ${ACCENT}`, marginLeft: 8}} />
      </div>
      <div style={{height: 8, borderRadius: 8, background: t.line}}>
        <div style={{height: '100%', width: `${p * 100}%`, background: t.fg, borderRadius: 8}} />
      </div>
    </div>
  );
};
const LaunchViz: FC<{active: boolean; local: number}> = ({active, local}) => {
  const t = useTone();
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', gap: 12, paddingBottom: 4}}>
      {[0.22, 0.34, 0.3, 0.5, 0.62, 0.8, 1].map((h, i) => (
        <div key={i} style={{flex: 1, height: `${(active ? sp(local, 2 + i * 3) : 0.3) * h * 100}%`, background: i === 6 ? ACCENT : t.line, borderRadius: 8}} />
      ))}
    </div>
  );
};
const SocialViz: FC<{active: boolean; local: number}> = ({active, local}) => {
  const t = useTone();
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
      {[0, 1, 2].map((i) => {
        const a = active ? sp(local, i * 4) : 0.4;
        return (
          <div key={i} style={{width: '30%', aspectRatio: '9/16', borderRadius: 16, background: i === 1 ? ACCENT : t.faint, border: `2px solid ${i === 1 ? ACCENT : t.line}`, transform: `translateY(${(1 - a) * 30 - (i === 1 ? 14 : 0)}px)`, opacity: a, position: 'relative'}}>
            <div style={{position: 'absolute', left: 10, bottom: 10, width: '55%', height: 8, borderRadius: 8, background: i === 1 ? '#fff' : t.line}} />
          </div>
        );
      })}
    </div>
  );
};

/* ============ 8 · 00:38–00:43  brand identity & positioning ============ */
export const S8 = () => (
  <Scene from={38} to={43}>
    <S8Body />
  </Scene>
);
const S8Body: FC = () => {
  const f = useCurrentFrame();
  const {P, cw} = useL();
  const t = useTone();
  const hs = hsize(P) * 0.9;
  const gap = 24;
  const cardsRow = !P;
  const cardH = P ? 250 : 440;
  const cardW = P ? cw : (cw - gap * 2) / 3;
  const dot = prog(f, 82, 112);
  const active = (a: number, b: number) => f >= a && f < b;
  return (
    <Safe style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
      <div style={{position: 'relative', height: hs * (P ? 3.3 : 2.2)}}>
        <Headline size={hs} style={{position: 'absolute', inset: 0}} lines={[{t: 'From the very', at: 3, out: 60}, {t: 'beginning.', at: 6, out: 60}]} />
        <Headline size={hs} style={{position: 'absolute', inset: 0}} lines={P ? [{t: 'Identity.', at: 66}, {t: 'Positioning.', at: 69}, {t: <span style={{color: ACCENT}}>Presence.</span>, at: 72}] : [{t: 'Identity. Positioning.', at: 66}, {t: <span style={{color: ACCENT}}>Presence.</span>, at: 70}]} />
      </div>
      <div style={{display: 'flex', flexDirection: cardsRow ? 'row' : 'column', gap}}>
        {/* identity */}
        <Card at={14} style={{width: cardW, height: cardH, padding: 30, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: `2px solid ${active(58, 84) ? ACCENT : t.faint}`}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <Mark size={P ? 90 : 120} fill={prog(f, 20, 40)} />
            <div style={{fontFamily: DISPLAY, fontWeight: 300, fontSize: P ? 110 : 130, letterSpacing: '-0.05em', color: t.fg, lineHeight: 1}}>Aa</div>
          </div>
          <div style={{display: 'flex', gap: 12}}>
            {[t.fg, ACCENT, '#C9C9C2', '#F0EEE8'].map((c, i) => <div key={i} style={{flex: 1, height: 56, borderRadius: 14, background: c, border: `1px solid ${t.line}`, transform: `scaleY(${sp(f, 34 + i * 4)})`, transformOrigin: 'bottom'}} />)}
          </div>
        </Card>
        {/* positioning */}
        <Card at={20} style={{width: cardW, height: cardH, padding: 30, position: 'relative', border: `2px solid ${active(84, 118) ? ACCENT : t.faint}`}}>
          <div style={{position: 'absolute', left: 30, right: 30, top: '50%', height: 2, background: t.line}} />
          <div style={{position: 'absolute', top: 30, bottom: 30, left: '50%', width: 2, background: t.line}} />
          {[[0.3, 0.7], [0.72, 0.62], [0.62, 0.24]].map(([x, y], i) => <div key={i} style={{position: 'absolute', left: `${x * 100}%`, top: `${y * 100}%`, width: 20, height: 20, borderRadius: 20, background: t.line}} />)}
          <div style={{position: 'absolute', left: `${lerp(0.3, 0.72, dot) * 100}%`, top: `${lerp(0.5, 0.2, dot) * 100}%`, width: 38, height: 38, borderRadius: 38, background: ACCENT, transform: 'translate(-50%,-50%)', boxShadow: '0 0 0 10px rgba(255,90,31,.16)'}} />
        </Card>
        {/* presence */}
        <Card at={26} style={{width: cardW, height: cardH, padding: 30, position: 'relative', overflow: 'hidden', border: `2px solid ${active(118, 150) ? ACCENT : t.faint}`}}>
          {[0, 1, 2].map((i) => {
            const r = prog(f, 100 + i * 8, 140 + i * 8);
            return <div key={i} style={{position: 'absolute', left: '50%', top: '50%', width: 80 + r * 340, height: 80 + r * 340, borderRadius: '50%', border: `3px solid ${i === 0 ? ACCENT : t.line}`, transform: 'translate(-50%,-50%)', opacity: 1 - r * 0.6}} />;
          })}
          <div style={{position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)'}}><Mark size={72} /></div>
        </Card>
      </div>
    </Safe>
  );
};

/* ============ 9 · 00:43–00:49  for others, and our own ============ */
export const S9 = () => (
  <Scene from={43} to={49}>
    <S9Body />
  </Scene>
);
export const Verity: FC<{size: number; color?: string}> = ({size, color}) => {
  const t = useTone();
  const c = color ?? t.fg;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: size * 0.28, color: c}}>
      <svg width={size * 0.8} height={size * 0.9} viewBox="0 0 40 46" fill={c}><path d="M4 2 H36 V8 L24 23 L36 38 V44 H4 V38 L16 23 L4 8 Z" /></svg>
      <span style={{fontFamily: BODY, fontWeight: 300, fontSize: size * 1.25, letterSpacing: '-0.04em', lineHeight: 1}}>verity</span>
    </div>
  );
};
export const Convoke: FC<{size: number; color?: string}> = ({size, color}) => {
  const t = useTone();
  return <span style={{fontFamily: DISPLAY, fontWeight: 500, fontSize: size * 1.2, letterSpacing: '-0.05em', color: color ?? t.fg}}>Convoke<span style={{color: '#1F7AFF'}}>.</span></span>;
};
const S9Body: FC = () => {
  const f = useCurrentFrame();
  const {P, cw} = useL();
  const t = useTone();
  const hs = hsize(P) * 0.9;
  const own = sp(f, 110);
  const gap = 24;
  const colW = P ? cw : (cw - gap) / 2;
  const colH = P ? 330 : 500;
  return (
    <Safe style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
      <div style={{position: 'relative', height: hs * 2.2}}>
        <Headline size={hs} style={{position: 'absolute', inset: 0}} lines={[{t: 'We build', at: 3, out: 96}, {t: 'for others.', at: 6, out: 96}]} />
        <Headline size={hs} style={{position: 'absolute', inset: 0}} lines={[{t: 'And we build', at: 102}, {t: <span style={{color: ACCENT}}>our own.</span>, at: 106}]} />
      </div>
      <div style={{display: 'flex', flexDirection: P ? 'column' : 'row', gap}}>
        <div style={{width: colW, height: colH, display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 16, opacity: 1 - own * 0.6}}>
          {[0, 1, 2, 3].map((i) => (
            <Card key={i} at={12 + i * 4} style={{padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
              <div style={{width: 40, height: 40, borderRadius: 12, background: t.line}} />
              <div><Bar w="70%" h={12} at={20 + i * 4} /><div style={{height: 10}} /><Bar w="45%" h={12} at={22 + i * 4} /></div>
            </Card>
          ))}
        </div>
        <div style={{width: colW, height: colH, display: 'flex', flexDirection: P ? 'row' : 'column', gap: 16}}>
          <Card at={108} style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px solid ${ACCENT}`}}>
            <Convoke size={P ? 50 : 56} />
          </Card>
          <Card at={116} style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px solid ${ACCENT}`}}>
            <Verity size={P ? 42 : 48} />
          </Card>
        </div>
      </div>
    </Safe>
  );
};

/* ============ 10 + 11 · product cards ============ */
/** Card height follows the artwork: convoke.png is 2:1; verity is cropped to the light dashboard on the brand sheet. */
const cardH = (kind: 'convoke' | 'verity', w: number) => (kind === 'convoke' ? w * 0.5 : w * 0.47);
const ProductCard: FC<{kind: 'convoke' | 'verity'; push: number; w: number}> = ({kind, push, w}) => {
  const t = useTone();
  const dark = kind === 'convoke';
  const h = cardH(kind, w);
  const imgW = w * 2.04;
  return (
    <div style={{width: w, height: h, borderRadius: 30, overflow: 'hidden', position: 'relative', background: dark ? '#0A0A0C' : '#F7F8FA', boxShadow: t.shadow, border: `1px solid ${t.faint}`}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + push * 0.06})`, transformOrigin: dark ? '70% 50%' : '50% 40%'}}>
        {dark ? (
          <Img src={staticFile('convoke.png')} style={{position: 'absolute', left: 0, top: 0, width: w, height: h}} />
        ) : (
          <Img src={staticFile('verity.png')} style={{position: 'absolute', width: imgW, left: -imgW * 0.4727, top: -imgW * (1024 / 1536) * 0.1787}} />
        )}
      </div>
    </div>
  );
};
const ProductScene: FC<{kind: 'convoke' | 'verity'; tags: string[]; tagAt: number[]; lead: string}> = ({kind, tags, tagAt, lead}) => {
  const f = useCurrentFrame();
  const {P, cw} = useL();
  const t = useTone();
  const hs = hsize(P) * 0.9;
  const w = P ? cw : 1060;
  const a = sp(f, 4);
  const push = prog(f, 0, 90);
  return (
    <Safe style={{display: 'flex', flexDirection: P ? 'column' : 'row', justifyContent: 'space-between', alignItems: P ? 'stretch' : 'center', gap: 40}}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 30, width: P ? '100%' : 560}}>
        <div style={{opacity: sp(f, 2), transform: `translateY(${(1 - sp(f, 2)) * 16}px)`}}>
          {kind === 'convoke' ? <Convoke size={P ? 70 : 76} /> : <Verity size={P ? 62 : 68} />}
        </div>
        <Headline size={hs * (P ? 0.8 : 0.62)} lines={lead.split('|').map((x, i) => ({t: x, at: 6 + i * 3}))} style={{letterSpacing: '-0.035em'}} />
        <div style={{display: 'flex', gap: 12, flexWrap: 'wrap'}}>
          {tags.map((x, i) => {
            const p = sp(f, tagAt[i]);
            return <span key={x} style={{opacity: p, transform: `translateY(${(1 - p) * 14}px)`, padding: '12px 24px', borderRadius: 40, border: `2px solid ${t.line}`, fontFamily: BODY, fontWeight: 500, fontSize: 30, color: t.fg}}>{x}</span>;
          })}
        </div>
      </div>
      <div style={{opacity: a, transform: `translateY(${(1 - a) * 40}px) scale(${lerp(0.96, 1, a)})`, alignSelf: P ? 'center' : 'auto'}}>
        <ProductCard kind={kind} push={push} w={w} />
      </div>
    </Safe>
  );
};
export const S10 = () => (
  <Scene from={49} to={52}>
    <ProductScene kind="convoke" lead="Bringing it|all together." tags={['Events', 'Communities', 'Opportunities']} tagAt={[16, 34, 52]} />
  </Scene>
);
export const S11 = () => (
  <Scene from={52} to={55}>
    <ProductScene kind="verity" lead="Built around|how business|operates." tags={['Operate', 'Optimize', 'Outperform']} tagAt={[34, 46, 58]} />
  </Scene>
);

/* ============ 12 · 00:55–00:59  different problems, same thinking ============ */
export const S12 = () => (
  <Scene from={55} to={59}>
    <S12Body />
  </Scene>
);
const S12Body: FC = () => {
  const f = useCurrentFrame();
  const {P, cw} = useL();
  const t = useTone();
  const hs = hsize(P) * 0.9;
  const w = P ? cw * 0.82 : (cw - 140) / 2;
  const h = cardH('verity', w);
  const thread = prog(f, 40, 72);
  return (
    <Safe style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
      <div style={{position: 'relative', height: hs * 2.2}}>
        <Headline size={hs} style={{position: 'absolute', inset: 0}} lines={[{t: 'Different', at: 3, out: 68, color: t.mute}, {t: 'problems.', at: 6, out: 68, color: t.mute}]} />
        <Headline size={hs} style={{position: 'absolute', inset: 0}} lines={[{t: 'Same', at: 74}, {t: <span style={{color: ACCENT}}>thinking.</span>, at: 77}]} />
      </div>
      <div style={{position: 'relative', display: 'flex', flexDirection: P ? 'column' : 'row', justifyContent: 'space-between', alignItems: 'center', gap: P ? 80 : 0}}>
        <div style={{opacity: sp(f, 6), transform: `translateY(${(1 - sp(f, 6)) * 24}px)`}}><ProductCard kind="convoke" push={0} w={w} /></div>
        <div style={{opacity: sp(f, 12), transform: `translateY(${(1 - sp(f, 12)) * 24}px)`}}><ProductCard kind="verity" push={0} w={w} /></div>
        {/* thread between the two, drawn from the first card's edge to the second */}
        <div style={{position: 'absolute', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', left: P ? '50%' : 0, right: P ? undefined : 0, top: P ? h : '50%', transform: P ? 'translateX(-50%)' : 'translateY(-50%)', width: P ? 4 : undefined, height: P ? 80 : 4, pointerEvents: 'none'}}>
          <div style={{width: P ? 4 : `${lerp(0, 140 / (w * 2 + 140), 1) * 100}%`, height: P ? `${thread * 100}%` : 4, background: ACCENT, borderRadius: 4, transformOrigin: 'center', transform: P ? undefined : `scaleX(${thread})`}} />
        </div>
      </div>
    </Safe>
  );
};

/* ============ 13 · 00:59–01:05  keywords → understand → build ============ */
export const S13 = () => (
  <Scene from={59} to={65}>
    <S13Body />
  </Scene>
);
const KEYS = [
  {k: 'Software', at: 12},
  {k: 'AI', at: 32},
  {k: 'Automation', at: 46},
  {k: 'Design', at: 64},
  {k: 'Creative technology', at: 80},
];
const S13Body: FC = () => {
  const f = useCurrentFrame();
  const {P, cw, pad} = useL();
  const t = useTone();
  const hs = hsize(P) * 0.84;
  const stage2 = prog(f, 98, 112);
  const idx = KEYS.reduce((acc, x, i) => (f >= x.at ? i : acc), -1);
  const stepW = P ? cw : (cw - 120) / 2;
  return (
    <Safe style={{display: 'flex', flexDirection: P ? 'column' : 'row', gap: 48, justifyContent: 'space-between', alignItems: P ? 'stretch' : 'center'}}>
      {/* stage 1 keywords */}
      <div style={{position: 'absolute', inset: 0, padding: `${pad.t}px ${pad.r}px ${pad.b}px ${pad.l}px`, display: 'flex', flexDirection: 'column', justifyContent: 'center', opacity: 1 - stage2, transform: `translateY(${-stage2 * 30}px)`}}>
        {KEYS.map((x, i) => {
          const a = sp(f, x.at - 6);
          const on = i === idx;
          return (
            <div key={x.k} style={{display: 'flex', alignItems: 'center', gap: 24, opacity: a, transform: `translateX(${(1 - a) * -24}px)`}}>
              <span style={{width: on ? 52 : 14, height: 14, borderRadius: 14, background: on ? ACCENT : t.line, transition: 'none'}} />
              <span style={{fontFamily: DISPLAY, fontWeight: 600, fontSize: hs * (P ? 0.9 : 1.2), letterSpacing: '-0.04em', lineHeight: 1.12, color: on || f > 96 ? t.fg : t.mute}}>{x.k}</span>
            </div>
          );
        })}
      </div>
      {/* stage 2 */}
      <div style={{position: 'absolute', inset: 0, padding: `${pad.t}px ${pad.r}px ${pad.b}px ${pad.l}px`, display: 'flex', flexDirection: P ? 'column' : 'row', gap: 40, alignItems: 'stretch', justifyContent: 'center', opacity: stage2}}>
        <Step n="01" title="Understand" sub="the problem first." w={stepW} delay={108}>
          <ProblemViz f={f - 108} />
        </Step>
        <Step n="02" title="Then build" sub="what makes sense." w={stepW} delay={140}>
          <BuildViz f={f - 140} />
        </Step>
      </div>
    </Safe>
  );
};
const Step: FC<{n: string; title: string; sub: string; w: number; delay: number; children: React.ReactNode}> = ({n, title, sub, w, delay, children}) => {
  const f = useCurrentFrame();
  const t = useTone();
  const a = sp(f, delay);
  const {P} = useL();
  return (
    <Card style={{width: w, flex: 1, padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', opacity: a, transform: `translateY(${(1 - a) * 30}px)`}}>
      <div style={{fontFamily: BODY, fontWeight: 500, fontSize: 24, letterSpacing: '0.16em', color: ACCENT}}>{n}</div>
      <div style={{flex: 1, position: 'relative', margin: '16px 0'}}>{children}</div>
      <div>
        <div style={{fontFamily: DISPLAY, fontWeight: 600, fontSize: P ? 64 : 58, letterSpacing: '-0.04em', color: t.fg, lineHeight: 1.05}}>{title}</div>
        <div style={{fontFamily: DISPLAY, fontWeight: 300, fontSize: P ? 50 : 46, letterSpacing: '-0.035em', color: t.mute, lineHeight: 1.1}}>{sub}</div>
      </div>
    </Card>
  );
};
const ProblemViz: FC<{f: number}> = ({f}) => {
  const t = useTone();
  const r = prog(f, 4, 40);
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'absolute', width: 70 + r * 260, height: 70 + r * 260, borderRadius: '50%', border: `3px solid ${t.line}`}} />
      <div style={{position: 'absolute', width: 70 + r * 160, height: 70 + r * 160, borderRadius: '50%', border: `3px solid ${t.line}`}} />
      <div style={{width: 50, height: 50, borderRadius: 50, background: ACCENT}} />
    </div>
  );
};
const BuildViz: FC<{f: number}> = ({f}) => {
  const t = useTone();
  const cells = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, width: 330}}>
        {cells.map((c) => {
          const a = sp(f, 4 + c * 3);
          return <div key={c} style={{aspectRatio: '1', borderRadius: 18, background: c === 4 ? ACCENT : t.line, opacity: a, transform: `scale(${lerp(0.5, 1, a)})`}} />;
        })}
      </div>
    </div>
  );
};

/* ============ 14 · 01:05–01:10  looking good ≠ the point; end on the wordmark ============ */
export const S14 = () => (
  <Scene from={65} to={70}>
    <S14Body />
  </Scene>
);
const S14Body: FC = () => {
  const f = useCurrentFrame();
  const {P} = useL();
  const t = useTone();
  const hs = hsize(P) * 0.9;
  const s1 = prog(f, 40, 58);
  const s2 = prog(f, 62, 80);
  const end = sp(f, 100);
  const text = (children: React.ReactNode, strike: number, at: number) => (
    <div style={{position: 'relative', display: 'inline-block'}}>
      {children}
      <div style={{position: 'absolute', left: 0, top: '56%', height: hs * 0.07, width: `${strike * 100}%`, background: ACCENT, borderRadius: 4}} />
    </div>
  );
  return (
    <>
      <Safe style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', opacity: 1 - end}}>
        <Headline size={hs} lines={[
          {t: 'Not just', at: 3, color: t.mute, weight: 400},
          {t: text('looking good.', s1, 0), at: 7},
          {t: 'Not just', at: 28, color: t.mute, weight: 400},
          {t: text('getting it out there.', s2, 0), at: 32},
        ]} />
      </Safe>
      <Safe style={{display: 'flex', flexDirection: P ? 'column' : 'row', alignItems: 'center', justifyContent: 'center', gap: P ? 50 : 70, opacity: end, transform: `scale(${lerp(0.96, 1, end)})`}}>
        <Mark size={P ? 300 : 280} />
        <Wordmark size={P ? 108 : 120} at={102} />
      </Safe>
    </>
  );
};
