import React from "react";
import {
  Img,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { c, font, VENTURES, WORLD_H } from "./brand";
import {
  At,
  Chip,
  Display,
  Env,
  Label,
  lively,
  remap,
  smooth,
  useSpr,
} from "./shared";

const CX = 960;
const CY = WORLD_H / 2;

/* ---------- 1. Cold open: words assemble into the name (0-4s) ---------- */
export const S1: React.FC = () => {
  const frame = useCurrentFrame();
  const words = ["IDEA", "PRODUCT", "SYSTEM", "EXPERIENCE"];
  const gather = useSpr(10);
  const merge = useSpr(72, lively);
  const light = interpolate(frame, [0, 24], [0, 1], {
    extrapolateRight: "clamp",
  });
  return (
    <Env fadeIn={false}>
      <At x={CX} y={CY} opacity={light * (1 - gather)}>
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: 5,
            background: c.fg,
            boxShadow: `0 0 40px 12px ${c.fg}55`,
          }}
        />
      </At>
      {words.map((w, i) => {
        const sx = (random(`s1x${i}`) - 0.5) * 1500;
        const sy = (random(`s1y${i}`) - 0.5) * 420;
        const tx = CX + (i - 1.5) * 340;
        return (
          <At
            key={w}
            x={CX + sx + (tx - CX - sx) * gather}
            y={CY + sy * (1 - gather)}
            opacity={gather * (1 - merge)}
          >
            <Label size={34}>{w}</Label>
          </At>
        );
      })}
      <At x={CX} y={CY} opacity={merge} scale={0.92 + 0.08 * merge}>
        <Display size={128}>PLOTARMOUR STUDIO</Display>
      </At>
    </Env>
  );
};

/* ---------- 2. Build: idea -> wireframe -> interface -> product (4-10s) ---------- */
const stage = (p: number, k: number, last = false) =>
  last
    ? interpolate(p, [k - 0.5, k], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : interpolate(p, [k - 0.5, k, k + 0.5], [0, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

export const S2: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [10, 140], [0, 3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const w = interpolate(p, [0, 1, 2, 2.6], [380, 520, 760, 760]);
  const h = interpolate(p, [0, 1, 2, 2.6], [280, 320, 400, 400]);
  const box = interpolate(p, [2.4, 2.8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const steps = ["IDEA", "WIREFRAME", "INTERFACE", "PRODUCT"];
  const dev = useSpr(112, lively);
  const rows = [0, 1, 2];
  return (
    <Env>
      <At x={CX} y={CY - 20} opacity={box}>
        <div
          style={{
            width: w,
            height: h,
            borderRadius: 18,
            border: `2px ${p < 0.6 ? "dashed" : "solid"} ${p < 1.6 ? c.muted : c.fg}`,
            background: p > 1.6 ? c.card : "transparent",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: stage(p, 0),
              display: "grid",
              placeItems: "center",
            }}
          >
            <svg
              width="220"
              height="120"
              viewBox="0 0 220 120"
              fill="none"
              stroke={c.muted}
              strokeWidth="3"
              strokeLinecap="round"
            >
              <path d="M10 90 C40 10 70 110 100 50 S160 20 210 70" />
              <path d="M30 105 L190 105" strokeDasharray="6 8" />
            </svg>
          </div>
          <div
            style={{ position: "absolute", inset: 24, opacity: stage(p, 1) }}
          >
            {rows.map((r) => (
              <div
                key={r}
                style={{
                  height: 34,
                  marginBottom: 18,
                  border: `1.5px solid ${c.dim}`,
                  borderRadius: 8,
                }}
              />
            ))}
            <div
              style={{
                width: 140,
                height: 40,
                border: `1.5px solid ${c.muted}`,
                borderRadius: 8,
              }}
            />
          </div>
          <div
            style={{ position: "absolute", inset: 28, opacity: stage(p, 2) }}
          >
            <Display size={34}>Orders</Display>
            {rows.map((r) => (
              <div
                key={r}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "18px 0",
                  borderBottom: `1px solid ${c.line}`,
                }}
              >
                <span
                  style={{ fontFamily: font.body, fontSize: 26, color: c.fg }}
                >
                  Order #{1040 + r}
                </span>
                <span
                  style={{
                    fontFamily: font.mono,
                    fontSize: 22,
                    color: c.muted,
                  }}
                >
                  IN PRODUCTION
                </span>
              </div>
            ))}
          </div>
        </div>
      </At>
      {[
        { x: CX - 300, w: 460, h: 290, r: 14 },
        { x: CX + 110, w: 200, h: 290, r: 20 },
        { x: CX + 300, w: 110, h: 220, r: 24 },
      ].map((d, i) => (
        <At
          key={i}
          x={d.x + 60}
          y={CY - 20}
          opacity={dev}
          scale={0.9 + 0.1 * dev}
        >
          <div
            style={{
              width: d.w,
              height: d.h,
              borderRadius: d.r,
              border: `2px solid ${c.fg}`,
              background: c.card,
              padding: 16,
            }}
          >
            <div
              style={{
                height: 12,
                width: "50%",
                background: c.fg,
                borderRadius: 6,
                marginBottom: 14,
              }}
            />
            <div
              style={{
                height: 8,
                background: c.dim,
                borderRadius: 4,
                marginBottom: 10,
              }}
            />
            <div
              style={{
                height: 8,
                width: "70%",
                background: c.dim,
                borderRadius: 4,
              }}
            />
          </div>
        </At>
      ))}
      <At x={CX} y={CY + 300}>
        <div style={{ display: "flex", gap: 40 }}>
          {steps.map((t, i) => (
            <Label key={t} active={p >= i - 0.2}>
              {t}
            </Label>
          ))}
        </div>
      </At>
    </Env>
  );
};

/* ---------- 3. Systems: linked windows collapse into DIGITAL SYSTEMS (10-16s) ---------- */
const SYS = ["CRM", "ERP", "WORKFLOW", "ANALYTICS", "AI", "AUTOMATION"];
const SysCard: React.FC<{ t: string; i: number; collapse: number }> = ({
  t,
  i,
  collapse,
}) => {
  const enter = useSpr(6 + i * 8);
  const x = 460 + (i % 3) * 500;
  const y = i < 3 ? CY - 170 : CY + 170;
  return (
    <At
      x={x + (CX - x) * collapse}
      y={y + (CY - y) * collapse}
      scale={(0.85 + 0.15 * enter) * (1 - 0.6 * collapse)}
      opacity={enter * (1 - collapse)}
    >
      <Chip w={320} h={120}>
        <Label size={26}>{t}</Label>
      </Chip>
    </At>
  );
};

export const S3: React.FC = () => {
  const frame = useCurrentFrame();
  const collapse = interpolate(frame, [120, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const title = useSpr(140);
  return (
    <Env>
      <svg
        width={1920}
        height={WORLD_H}
        style={{ position: "absolute", inset: 0, opacity: 1 - collapse }}
      >
        {SYS.map((_, i) => {
          const x = 460 + (i % 3) * 500;
          const y = i < 3 ? CY - 170 : CY + 170;
          return (
            <line
              key={i}
              x1={CX}
              y1={CY}
              x2={x}
              y2={y}
              stroke={c.muted}
              strokeWidth={1.5}
              strokeDasharray="4 10"
              strokeDashoffset={-frame * 2}
            />
          );
        })}
      </svg>
      <At x={CX} y={CY} opacity={1 - collapse}>
        <div
          style={{ width: 22, height: 22, borderRadius: 11, background: c.fg }}
        />
      </At>
      {SYS.map((t, i) => (
        <SysCard key={t} t={t} i={i} collapse={collapse} />
      ))}
      <At x={CX} y={CY} opacity={title} scale={0.94 + 0.06 * title}>
        <Display size={110}>DIGITAL SYSTEMS</Display>
      </At>
    </Env>
  );
};

/* ---------- 4. Intelligence: data -> model -> context -> decision -> action (16-22s) ---------- */
const CHAIN = ["DATA", "MODEL", "CONTEXT", "DECISION", "ACTION"];
export const S4: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Env>
      <svg
        width={1920}
        height={WORLD_H}
        style={{ position: "absolute", inset: 0 }}
      >
        <line
          x1={340}
          y1={CY}
          x2={1580}
          y2={CY}
          stroke={c.line}
          strokeWidth={2}
        />
        {Array.from({ length: 80 }).map((_, i) => {
          const u = (frame * 0.007 + random(`p${i}`)) % 1;
          const x = 60 + u * 1800;
          const spread = 170 * (1 - Math.min(1, u * 1.15));
          const y = CY + (random(`py${i}`) - 0.5) * 2 * spread;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={2.4}
              fill={c.fg}
              opacity={0.35 + 0.5 * random(`po${i}`)}
            />
          );
        })}
      </svg>
      {CHAIN.map((t, i) => {
        const on = frame >= 14 + i * 24;
        return (
          <At key={t} x={340 + i * 310} y={CY}>
            <Chip w={230} h={90} active={on}>
              <Label size={22} active={on}>
                {t}
              </Label>
            </Chip>
          </At>
        );
      })}
    </Env>
  );
};

/* ---------- 5. Design -> experience (22-28s), slower ---------- */
export const S5: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = useSpr(6);
  const move = useSpr(30);
  const hover = frame > 80;
  const press = frame > 104 && frame < 116;
  const cx = interpolate(move, [0, 1], [1780, 1500]);
  const cy = interpolate(move, [0, 1], [CY + 180, CY + 10]);
  const out = interpolate(frame, [130, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <Env>
      <div style={{ opacity: enter * (1 - out * 0.7) }}>
        <At x={420} y={CY - 10}>
          <span
            style={{
              fontFamily: font.display,
              fontWeight: 700,
              fontSize: 300,
              color: c.fg,
              letterSpacing: "-0.05em",
            }}
          >
            Aa
          </span>
        </At>
        <At x={420} y={CY + 170}>
          <div style={{ display: "flex", gap: 10 }}>
            {[c.fg, c.muted, c.dim, c.line, c.card].map((col) => (
              <div
                key={col}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  background: col,
                  border: `1px solid ${c.dim}`,
                }}
              />
            ))}
          </div>
        </At>
        <At x={CX + 20} y={CY - 10}>
          <div style={{ display: "grid", gap: 14 }}>
            {[72, 52, 40, 30].map((sz) => (
              <div
                key={sz}
                style={{
                  fontFamily: font.display,
                  fontWeight: 500,
                  fontSize: sz,
                  color: c.fg,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.05,
                }}
              >
                Precision, {sz}px
              </div>
            ))}
          </div>
        </At>
        <At x={1500} y={CY + 10} scale={press ? 0.96 : 1}>
          <div
            style={{
              padding: "22px 44px",
              borderRadius: 999,
              border: `2px solid ${c.fg}`,
              background: hover ? c.fg : "transparent",
              color: hover ? c.bg : c.fg,
              fontFamily: font.body,
              fontWeight: 500,
              fontSize: 30,
            }}
          >
            Get started
          </div>
        </At>
        <At x={1500} y={CY + 120}>
          <Label size={18} active={hover}>
            {press ? "PRESSED" : hover ? "HOVER" : "DEFAULT"}
          </Label>
        </At>
        <At x={cx} y={cy}>
          <svg width="30" height="36" viewBox="0 0 30 36">
            <path
              d="M2 2 L2 28 L10 21 L16 34 L21 32 L15 19 L26 19 Z"
              fill={c.fg}
              stroke={c.bg}
              strokeWidth="1.5"
            />
          </svg>
        </At>
      </div>
      <At x={CX} y={CY} opacity={out}>
        <Display size={104}>DESIGN → EXPERIENCE</Display>
      </At>
    </Env>
  );
};

/* ---------- 6. Experiments: words collide into EXPERIMENTS (28-34s) ---------- */
const EXP = [
  "GAME",
  "INTERACTIVE",
  "3D",
  "AI",
  "WEB",
  "MOBILE",
  "AUTOMATION",
  "EXPERIMENT",
];
export const S6: React.FC = () => {
  const frame = useCurrentFrame();
  const fly = interpolate(frame, [8, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const crush = interpolate(frame, [70, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const title = useSpr(100, lively);
  return (
    <Env>
      {EXP.map((w, i) => {
        const a = (i / EXP.length) * Math.PI * 2;
        const r = (1 - fly) * 1000 + (1 - crush) * 260;
        return (
          <At
            key={w}
            x={CX + Math.cos(a) * r * 1.5}
            y={CY + Math.sin(a) * r * 0.55}
            opacity={
              interpolate(fly, [0, 0.3], [0, 1], {
                extrapolateRight: "clamp",
              }) *
              (1 - crush)
            }
          >
            <Label size={28}>{w}</Label>
          </At>
        );
      })}
      <At x={CX} y={CY} opacity={title} scale={0.9 + 0.1 * title}>
        <Display size={124}>EXPERIMENTS</Display>
      </At>
    </Env>
  );
};

/* ---------- 7. Ventures orbit the mark (34-40s) ---------- */
export const S7: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = useSpr(4);
  return (
    <Env>
      <svg
        width={1920}
        height={WORLD_H}
        style={{ position: "absolute", inset: 0 }}
      >
        <ellipse
          cx={CX}
          cy={CY}
          rx={480}
          ry={190}
          fill="none"
          stroke={c.line}
          strokeWidth={1.5}
          strokeDasharray="3 9"
        />
      </svg>
      <At x={CX} y={CY} scale={0.7 + 0.3 * enter} opacity={enter}>
        <Img
          src={staticFile("logo-mark.png")}
          style={{ width: 120, height: 120, objectFit: "contain" }}
        />
      </At>
      {VENTURES.map((v, i) => {
        const a = (i / VENTURES.length) * Math.PI * 2 + frame * 0.014;
        const depth = (Math.sin(a) + 1) / 2;
        const appear = remap(frame, 12 + i * 8, 30 + i * 8, 0, 1);
        return (
          <React.Fragment key={v}>
            <At
              x={CX + Math.cos(a) * 480}
              y={CY + Math.sin(a) * 190}
              scale={0.82 + 0.28 * depth}
              opacity={appear * (0.55 + 0.45 * depth)}
            >
              <Chip w={250} h={84}>
                <Display size={34}>{v}</Display>
              </Chip>
            </At>
          </React.Fragment>
        );
      })}
    </Env>
  );
};

/* ---------- 8. Client work: problem to launch (40-46s) ---------- */
const FLOW = ["BUSINESS", "PROBLEM", "STRATEGY", "DESIGN", "BUILD", "LAUNCH"];
const OUT = [
  "WEBSITE",
  "DASHBOARD",
  "MOBILE APP",
  "AUTOMATION",
  "BRAND EXPERIENCE",
  "DIGITAL SYSTEM",
];
export const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const prog = interpolate(frame, [10, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const idx = Math.min(OUT.length - 1, Math.floor(frame / 27));
  const cycle = 1 - Math.abs(((frame % 27) / 27) * 2 - 1) ** 3;
  return (
    <Env>
      <svg
        width={1920}
        height={WORLD_H}
        style={{ position: "absolute", inset: 0 }}
      >
        <line
          x1={340}
          y1={CY - 90}
          x2={1580}
          y2={CY - 90}
          stroke={c.line}
          strokeWidth={3}
        />
        <line
          x1={340}
          y1={CY - 90}
          x2={340 + 1240 * prog}
          y2={CY - 90}
          stroke={c.fg}
          strokeWidth={3}
        />
      </svg>
      {FLOW.map((t, i) => (
        <At key={t} x={340 + i * 248} y={CY - 90}>
          <Chip w={200} h={70} active={prog >= i / (FLOW.length - 1) - 0.01}>
            <Label size={19} active={prog >= i / (FLOW.length - 1) - 0.01}>
              {t}
            </Label>
          </Chip>
        </At>
      ))}
      <At x={CX} y={CY + 110} opacity={cycle} scale={0.96 + 0.04 * cycle}>
        <Display size={92}>{OUT[idx]}</Display>
      </At>
    </Env>
  );
};

/* ---------- 9. Four words (46-51s) ---------- */
const FOUR = ["IDEAS", "PRODUCTS", "SYSTEMS", "EXPERIENCES"];
const WORD_POS = [
  { x: 480, y: CY - 110 },
  { x: 1380, y: CY - 110 },
  { x: 480, y: CY + 110 },
  { x: 1380, y: CY + 110 },
];
export const S9: React.FC = () => (
  <Env>
    {FOUR.map((w, i) => (
      <Word key={w} w={w} i={i} />
    ))}
  </Env>
);
const Word: React.FC<{ w: string; i: number }> = ({ w, i }) => {
  const e = useSpr(4 + i * 34, lively);
  return (
    <At
      x={WORD_POS[i].x}
      y={WORD_POS[i].y}
      opacity={e}
      scale={0.9 + 0.1 * e}
    >
      <Display size={92}>{w}</Display>
    </At>
  );
};

/* ---------- 10. Collapse into the mark (51-53.5s) ---------- */
export const S10: React.FC = () => {
  const collapse = useSpr(0, smooth);
  const mark = useSpr(30, lively);
  return (
    <Env fadeIn={false}>
      {FOUR.map((w, i) => (
        <At
          key={w}
          x={WORD_POS[i].x + (CX - WORD_POS[i].x) * collapse}
          y={WORD_POS[i].y + (CY - WORD_POS[i].y) * collapse}
          opacity={1 - collapse}
          scale={1 - 0.7 * collapse}
        >
          <Display size={92}>{w}</Display>
        </At>
      ))}
      <At x={CX} y={CY} opacity={mark} scale={0.8 + 0.2 * mark}>
        <Img
          src={staticFile("logo-mark.png")}
          style={{ width: 170, height: 170, objectFit: "contain" }}
        />
      </At>
    </Env>
  );
};

/* ---------- End card (53.5-57s), full frame ---------- */
export const EndCard: React.FC = () => {
  const a = useSpr(0);
  const b = useSpr(14);
  const t = useSpr(34);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: c.bg,
        display: "grid",
        placeItems: "center",
        opacity: a,
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div style={{ opacity: a, transform: `translateY(${(1 - a) * 24}px)` }}>
          <Display size={210}>PLOTARMOUR</Display>
        </div>
        <div
          style={{
            opacity: b,
            marginTop: 18,
            transform: `translateY(${(1 - b) * 16}px)`,
          }}
        >
          <Label size={44}>STUDIO</Label>
        </div>
        <div style={{ opacity: t, marginTop: 64 }}>
          <span style={{ fontFamily: font.body, fontSize: 44, color: c.muted }}>
            Ideas into products. Products into businesses.
          </span>
        </div>
        <div style={{ opacity: t, marginTop: 36 }}>
          <Label size={30}>plotarmour.in</Label>
        </div>
      </div>
    </div>
  );
};
