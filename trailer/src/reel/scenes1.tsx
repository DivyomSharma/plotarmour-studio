import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { font } from "../brand";
import {
  FG,
  GLIDE,
  GREEN,
  HAIR,
  IN_OUT,
  MUTED,
  Mono,
  OUT,
  Pill,
  Rise,
  RiseWords,
  display,
  glass,
  mix,
  prog,
  useT,
} from "../intern/kit";
import { M, RobotCam, Shot, Tag, W, Win } from "./bits";

const BOX_W = W - M * 2; // 1248

/* ================================================================== */
/* 01 — OPEN: fast cuts, then the problem                              */
/* ================================================================== */
const CODE: [string, string][] = [
  ["export function ", "#c792ea"],
  ["Product", "#82aaff"],
  ["() {\n  const idea = ", FG],
  ["design", "#82aaff"],
  ["();\n  return ", FG],
  ["build", "#82aaff"],
  ["(idea)\n    .", FG],
  ["ship", "#addb67"],
  ["();\n}", FG],
];

const CUT_H = 780; // 1.6:1 so whole screenshots show, uncropped

const CodeCard: React.FC<{ t: number }> = ({ t }) => {
  const n = 36 + Math.floor(Math.max(0, t) * 420);
  let used = 0;
  return (
    <div
      style={{
        ...glass(28),
        width: BOX_W,
        height: CUT_H,
        padding: "50px 72px",
        fontFamily: font.mono,
        fontSize: 46,
        lineHeight: 1.6,
        whiteSpace: "pre",
      }}
    >
      <div style={{ display: "flex", gap: 10, marginBottom: 40 }}>
        {[0, 1, 2].map((d) => (
          <span key={d} style={{ width: 14, height: 14, borderRadius: 9, background: "#2a2a2a" }} />
        ))}
      </div>
      {CODE.map(([s, c], i) => {
        const take = Math.max(0, Math.min(s.length, n - used));
        used += s.length;
        return (
          <span key={i} style={{ color: c }}>
            {s.slice(0, take)}
          </span>
        );
      })}
    </div>
  );
};

const CUT_LEN = 0.4;
const CUT_T0 = 0.1;
const CUTS = 5;

export const S1Open: React.FC = () => {
  const t = useT();
  const idx = Math.min(CUTS - 1, Math.max(0, Math.floor((t - CUT_T0) / CUT_LEN)));
  const lp = Math.min(1, Math.max(0, (t - CUT_T0 - idx * CUT_LEN) / CUT_LEN));
  const out = prog(t, 2.1, 2.5, IN_OUT);
  const scale = mix(1.05, 1, OUT(lp));
  const shots = [
    <Shot key="a" src="v/studio-home.png" w={BOX_W} h={CUT_H} pos="50% 50%" />,
    <Shot key="b" src="v/verity-live.jpg" w={BOX_W} h={CUT_H} pos="50% 50%" />,
    <CodeCard key="c" t={t - CUT_T0 - 2 * CUT_LEN} />,
    <Shot key="d" src="v/convoke-live.jpg" w={BOX_W} h={CUT_H} pos="50% 50%" />,
    <Shot key="e" src="v/candor-live.jpg" w={BOX_W} h={CUT_H} pos="50% 50%" />,
  ];
  const labels = ["Interfaces", "Product screens", "Code", "Communities", "Branding"];
  return (
    <AbsoluteFill>
      {t < 2.6 && (
        <div
          style={{
            position: "absolute",
            left: M,
            top: 250,
            opacity: 1 - out,
            transform: `scale(${scale}) translateY(${out * -30}px)`,
            filter: `blur(${out * 10}px)`,
          }}
        >
          {shots[idx]}
        </div>
      )}
      <div style={{ position: "absolute", left: M, top: 72, opacity: 1 - out }}>
        <Mono size={22} track={0.28} color={FG}>
          {String(idx + 1).padStart(2, "0")} / 05 — {labels[idx]}
        </Mono>
      </div>

      <Win a={2.5} b={4.4}>
        <div style={{ position: "absolute", left: M, top: 430, width: BOX_W }}>
          <h1 style={display(124)}>
            <Rise at={2.55}>Most ideas</Rise>
            <Rise at={2.67}>don’t fail</Rise>
            <Rise at={2.79} style={{ color: MUTED }}>
              because they’re bad.
            </Rise>
          </h1>
        </div>
      </Win>
      <Win a={4.4}>
        <div style={{ position: "absolute", left: M, top: 430, width: BOX_W }}>
          <h1 style={display(116)}>
            <Rise at={4.45}>They fail because</Rise>
            <Rise at={4.57} style={{ color: MUTED }}>
              they never get built
            </Rise>
            <Rise at={4.69}>
              properly<span style={{ color: GREEN }}>.</span>
            </Rise>
          </h1>
        </div>
      </Win>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 02 — THE BRIDGE: design files → code → animation → product          */
/* ================================================================== */
const STEPS = [
  { t: "Design files", s: "Interfaces & systems" },
  { t: "Code", s: "Built properly" },
  { t: "Animation", s: "Motion with intent" },
  { t: "Finished product", s: "Ready to use" },
];

const StepGlyph: React.FC<{ i: number; on: number }> = ({ i, on }) => {
  const c = on > 0.5 ? FG : "rgba(255,255,255,0.35)";
  if (i === 0)
    return (
      <svg width={72} height={72} viewBox="0 0 84 84" fill="none" stroke={c} strokeWidth={3}>
        <rect x="8" y="10" width="68" height="14" rx="4" />
        <rect x="8" y="32" width="30" height="42" rx="4" />
        <rect x="46" y="32" width="30" height="18" rx="4" />
        <rect x="46" y="56" width="30" height="18" rx="4" />
      </svg>
    );
  if (i === 1)
    return (
      <svg width={72} height={72} viewBox="0 0 84 84" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 24 L12 42 L30 60" />
        <path d="M54 24 L72 42 L54 60" />
        <path d="M46 16 L38 68" />
      </svg>
    );
  if (i === 2)
    return (
      <svg width={72} height={72} viewBox="0 0 84 84" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round">
        <path d="M8 68 C 28 68, 28 16, 48 16 S 68 16, 76 16" />
        <circle cx="48" cy="16" r="7" fill={on > 0.5 ? FG : "none"} />
      </svg>
    );
  return (
    <svg width={72} height={72} viewBox="0 0 84 84" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="42" cy="42" r="32" />
      <path d="M26 43 L38 55 L59 30" />
    </svg>
  );
};

const COL_X = 760;
const COL_W = W - M - COL_X; // 584
const PITCH = 250;
const CARD_H = 226;
const COL_TOP = 150;

export const S2Bridge: React.FC = () => {
  const t = useT();
  const beam = prog(t, 0.9, 3.4, GLIDE);
  return (
    <AbsoluteFill>
      <Tag n="02" label="The bridge" />
      <div style={{ position: "absolute", left: M, top: 440, width: 620 }}>
        <h1 style={display(100)}>
          <Rise at={0.15}>That’s where</Rise>
          <Rise at={0.27}>we come in.</Rise>
        </h1>
      </div>
      <div style={{ position: "absolute", left: COL_X - 36, top: COL_TOP + CARD_H / 2, width: 3, height: PITCH * 3, background: "rgba(255,255,255,0.1)" }} />
      <div style={{ position: "absolute", left: COL_X - 36, top: COL_TOP + CARD_H / 2, width: 3, height: PITCH * 3 * beam, background: FG, boxShadow: "0 0 24px 4px rgba(255,255,255,0.5)" }} />
      {STEPS.map((s, i) => {
        const at = 0.7 + i * 0.8;
        const p = prog(t, at, at + 0.6, OUT);
        const on = prog(t, at + 0.2, at + 0.5);
        return (
          <div
            key={s.t}
            style={{
              ...glass(28, { borderColor: on > 0.5 ? "rgba(255,255,255,0.35)" : HAIR }),
              position: "absolute",
              left: COL_X,
              top: COL_TOP + i * PITCH,
              width: COL_W,
              height: CARD_H,
              display: "flex",
              alignItems: "center",
              gap: 28,
              padding: "0 32px",
              opacity: p,
              transform: `translateX(${(1 - p) * 60}px)`,
              overflow: "hidden",
            }}
          >
            <StepGlyph i={i} on={on} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: font.display, fontWeight: 700, fontSize: 46, letterSpacing: "-0.035em", color: on > 0.5 ? FG : MUTED }}>
                {s.t}
              </div>
              <Mono size={17} track={0.22}>
                {s.s}
              </Mono>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 03 — IDENT                                                          */
/* ================================================================== */
export const S3Ident: React.FC = () => {
  const t = useT();
  const open = prog(t, 0, 1.2, OUT);
  const mark = prog(t, 0.5, 1.2, OUT);
  return (
    <AbsoluteFill>
      <RobotCam from={4} cx={470} cy={640} scale={mix(0.88, 0.96, prog(t, 0, 4.5, GLIDE))} opacity={open} />
      <div style={{ position: "absolute", left: 820, top: 300, width: W - 820 - M }}>
        <div style={{ opacity: mark, transform: `scale(${mix(0.8, 1, mark)})`, transformOrigin: "0 50%", filter: mark < 0.98 ? `blur(${(1 - mark) * 12}px)` : undefined }}>
          <Img src={staticFile("logo-mark.png")} style={{ height: 96, width: "auto", display: "block" }} />
        </div>
        <div style={{ ...display(92), marginTop: 28 }}>
          <Rise at={0.8} dur={0.9}>
            PlotArmour
          </Rise>
          <Rise at={0.92} dur={0.9}>
            Studio
          </Rise>
        </div>
        <div style={{ marginTop: 36 }}>
          <Rise at={1.7} dur={0.8}>
            <Mono size={17} track={0.24} color={MUTED}>
              Products · Brands · Experiences
            </Mono>
          </Rise>
        </div>
        <div style={{ marginTop: 18, ...display(42, { fontWeight: 500, letterSpacing: "-0.03em", color: MUTED }) }}>
          <RiseWords text="from the ground up." at={2.3} stagger={0.08} hi={{ ground: FG }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 04 — WEB / PRODUCT DESIGN                                           */
/* ================================================================== */
const CARD_X = 720;
const CARD_W = W - M - CARD_X; // 624
const CARD_HH = 390;

export const S4Web: React.FC = () => {
  const t = useT();
  const sw = prog(t, 2.6, 3.8, IN_OUT);
  const cards = [
    { src: "v/verity-live.jpg", y: 590, d: 3.2 },
    { src: "v/convoke-live.jpg", y: 460, d: 3.0 },
    { src: "v/candor-live.jpg", y: 330, d: 2.8 },
  ];
  return (
    <AbsoluteFill>
      <Tag n="04" label="Web & product" />
      <Win a={0} b={3.0}>
        <div style={{ position: "absolute", left: M, top: 360, width: 560 }}>
          <h1 style={display(78)}>
            <Rise at={0.1}>From a</Rise>
            <Rise at={0.22}>landing page…</Rise>
          </h1>
        </div>
      </Win>
      <Win a={3.0} b={6.4}>
        <div style={{ position: "absolute", left: M, top: 360, width: 560 }}>
          <h1 style={display(78)}>
            <Rise at={3.05}>…to a complete</Rise>
            <Rise at={3.17}>web platform.</Rise>
          </h1>
        </div>
      </Win>
      {cards.map((c) => {
        const p = prog(t, c.d, c.d + 0.8, OUT);
        return (
          <div key={c.src} style={{ position: "absolute", left: CARD_X, top: c.y + (1 - p) * 120, opacity: p, filter: "brightness(0.62)" }}>
            <Shot src={c.src} w={CARD_W} h={CARD_HH} pos="50% 0%" r={22} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: CARD_X, top: mix(210, 190, sw), transform: `scale(${mix(1, 0.92, sw)})`, transformOrigin: "50% 0%" }}>
        <Shot src="v/studio-home.png" w={CARD_W} h={CARD_HH + 20} pos="50% 0%" zoom={1.04} r={22} />
      </div>
      <Win a={6.1}>
        <div style={{ position: "absolute", left: M, top: 760, display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
          {["Design it", "Build it", "Make it work"].map((l, i) => {
            const p = prog(t, 6.2 + i * 0.35, 6.7 + i * 0.35, OUT);
            return (
              <div key={l} style={{ opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}>
                <Pill dot={GREEN} size={20} pad="14px 28px" color={FG}>
                  {l}
                </Pill>
              </div>
            );
          })}
        </div>
      </Win>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 05 — MOTION / VIDEO / CREATIVE                                      */
/* ================================================================== */
const TRACKS = [
  { name: "Motion design", from: 0.04, to: 0.5 },
  { name: "Product films", from: 0.18, to: 0.72 },
  { name: "Social content", from: 0.34, to: 0.86 },
  { name: "Launch visuals", from: 0.5, to: 0.97 },
];

export const S5Motion: React.FC = () => {
  const t = useT();
  const play = prog(t, 1.4, 5.8, (n) => n);
  const win = prog(t, 0.3, 1.1, OUT);
  const TL_W = BOX_W - 48;
  return (
    <AbsoluteFill>
      <Tag n="05" label="Motion & creative" />
      <Win a={0} b={2.6}>
        <div style={{ position: "absolute", left: M, top: 130, width: BOX_W }}>
          <h1 style={display(84)}>
            <Rise at={0.1}>Need to explain something</Rise>
            <Rise at={0.22} style={{ color: MUTED }}>
              complicated?
            </Rise>
          </h1>
        </div>
      </Win>
      <Win a={2.6}>
        <div style={{ position: "absolute", left: M, top: 130, width: BOX_W }}>
          <h1 style={display(84)}>
            <Rise at={2.65}>We turn it into something</Rise>
            <Rise at={2.77}>
              people <span style={{ color: GREEN }}>want</span> to watch.
            </Rise>
          </h1>
        </div>
      </Win>
      <div style={{ position: "absolute", left: M, top: 340, opacity: win, transform: `translateY(${(1 - win) * 40}px)` }}>
        <div style={{ ...glass(28), width: BOX_W, height: 440, position: "relative", overflow: "hidden" }}>
          <RobotCam from={9} cx={BOX_W / 2} cy={250} scale={0.82} />
          <div style={{ position: "absolute", left: 28, top: 24 }}>
            <Pill dot={GREEN} size={16} pad="10px 20px" color={FG}>
              Rec
            </Pill>
          </div>
          <div style={{ position: "absolute", right: 28, top: 30 }}>
            <Mono size={18} track={0.2} color={FG}>
              00:{String(Math.floor(play * 30)).padStart(2, "0")}:{String(Math.floor((t * 60) % 60)).padStart(2, "0")}
            </Mono>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: M, top: 810, width: BOX_W, height: 240, opacity: win, transform: `translateY(${(1 - win) * 40}px)` }}>
        <div style={{ ...glass(24), position: "absolute", inset: 0 }} />
        {TRACKS.map((tr, i) => {
          const active = play >= tr.from && play <= tr.to;
          const grow = prog(play, tr.from, tr.from + 0.1, OUT);
          return (
            <div key={tr.name} style={{ position: "absolute", left: 24, top: 22 + i * 52, width: TL_W, height: 42 }}>
              <div
                style={{
                  position: "absolute",
                  left: tr.from * TL_W,
                  width: (tr.to - tr.from) * TL_W * grow,
                  height: 42,
                  borderRadius: 10,
                  background: active ? FG : "rgba(255,255,255,0.16)",
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 16,
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                }}
              >
                <Mono size={17} track={0.16} color={active ? "#050505" : MUTED}>
                  {tr.name}
                </Mono>
              </div>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 24 + play * TL_W, top: 10, bottom: 10, width: 3, background: GREEN, boxShadow: "0 0 18px 2px rgba(34,197,94,0.7)" }} />
      </div>
      <Win a={6.0}>
        <div style={{ position: "absolute", left: M, top: 1090, width: BOX_W, ...display(42, { fontWeight: 500, letterSpacing: "-0.03em", color: MUTED }) }}>
          <RiseWords text="Creative that has a purpose beyond looking good." at={6.1} stagger={0.05} hi={{ purpose: FG }} />
        </div>
      </Win>
    </AbsoluteFill>
  );
};
