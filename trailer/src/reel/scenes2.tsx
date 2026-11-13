import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { font } from "../brand";
import {
  FG,
  GLIDE,
  GREEN,
  HAIR_S,
  MUTED,
  Mono,
  OUT,
  Pill,
  Rise,
  RiseWords,
  display,
  mix,
  prog,
  useT,
} from "../intern/kit";
import { M, RobotCam, Shot, THEME, VerityMark, W, Tag, Win, serif, serifItalic } from "./bits";

const BOX_W = W - M * 2;

/* ================================================================== */
/* 06 — BRANDING                                                       */
/* ================================================================== */
const Swatches: React.FC<{ colors: string[]; at: number }> = ({ colors, at }) => {
  const t = useT();
  return (
    <div style={{ position: "absolute", left: 28, bottom: 26, display: "flex", gap: 10 }}>
      {colors.map((c, i) => {
        const p = prog(t, at + i * 0.1, at + 0.4 + i * 0.1, OUT);
        return <span key={c} style={{ width: 34, height: 34, borderRadius: 99, background: c, border: `1px solid ${HAIR_S}`, opacity: p, transform: `scale(${p})` }} />;
      })}
    </div>
  );
};

const IdCard: React.FC<{ i: number; at: number; bg: string; colors: string[]; children: React.ReactNode }> = ({ i, at, bg, colors, children }) => {
  const t = useT();
  const p = prog(t, at, at + 0.8, OUT);
  const col = i % 2;
  const row = Math.floor(i / 2);
  return (
    <div
      style={{
        position: "absolute",
        left: M + col * 636,
        top: 340 + row * 342,
        width: 612,
        height: 318,
        borderRadius: 28,
        background: bg,
        border: `1px solid ${HAIR_S}`,
        boxShadow: "0 40px 100px rgba(0,0,0,0.6)",
        overflow: "hidden",
        opacity: p,
        transform: `translateY(${(1 - p) * 70}px) scale(${mix(0.94, 1, p)})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {children}
      <Swatches colors={colors} at={at + 0.7} />
    </div>
  );
};

const BRAND_ITEMS = ["Naming", "Strategy", "Visual identity", "Design systems"];

export const S6Brand: React.FC = () => {
  const t = useT();
  const which = Math.min(3, Math.floor(Math.max(0, t - 2.8) / 0.9));
  return (
    <AbsoluteFill>
      <Tag n="06" label="Branding" />
      <Win a={0} b={2.4}>
        <div style={{ position: "absolute", left: M, top: 110, width: BOX_W }}>
          <h1 style={display(88)}>
            <Rise at={0.1}>And when the idea needs</Rise>
            <Rise at={0.22}>an identity —</Rise>
          </h1>
        </div>
      </Win>
      <Win a={2.4}>
        <div style={{ position: "absolute", left: M, top: 110, width: BOX_W }}>
          <h1 style={display(88)}>
            <Rise at={2.45}>we build the brand</Rise>
            <Rise at={2.57}>
              <span style={{ color: MUTED }}>around it.</span>
            </Rise>
          </h1>
        </div>
      </Win>
      <IdCard i={0} at={0.9} bg="#fdf3f3" colors={["#fdf3f3", "#7b0014", "#14090b"]}>
        <span style={{ fontFamily: serif, fontSize: 84, color: "#14090b", letterSpacing: "-0.02em" }}>
          Convoke<span style={{ color: THEME.convoke.accent }}>.</span>
        </span>
      </IdCard>
      <IdCard i={1} at={1.1} bg="linear-gradient(160deg,#2a1b10,#0d0805)" colors={["#0d0805", "#e9b98a", "#f3e3d0"]}>
        <span style={{ fontFamily: font.display, fontWeight: 500, fontSize: 70, color: "#f3e3d0", letterSpacing: "-0.03em", display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ width: 62, height: 62, borderRadius: 99, background: THEME.candor.accent, color: "#2a1b10", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 44 }}>c</span>
          candor
        </span>
      </IdCard>
      <IdCard i={2} at={1.3} bg="#fafafa" colors={["#0f1115", "#0a84ff", "#e6e8eb"]}>
        <span style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <VerityMark h={74} color="#0a84ff" />
          <span style={{ fontFamily: font.display, fontWeight: 300, fontSize: 78, letterSpacing: "-0.04em", color: "#0f1115" }}>verity</span>
        </span>
      </IdCard>
      <IdCard i={3} at={1.5} bg="#050505" colors={["#050505", "#fafafa", "#22c55e"]}>
        <span style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Img src={staticFile("logo-mark.png")} style={{ height: 78, width: "auto" }} />
          <span style={{ fontFamily: font.display, fontWeight: 700, fontSize: 48, letterSpacing: "-0.04em", color: FG, lineHeight: 0.95 }}>
            PlotArmour
            <br />
            Studio
          </span>
        </span>
      </IdCard>
      <div style={{ position: "absolute", left: M, top: 1040, display: "flex", gap: 14 }}>
        {BRAND_ITEMS.map((l, i) => {
          const p = prog(t, 2.6 + i * 0.2, 3.0 + i * 0.2, OUT);
          const on = which === i && t > 2.8;
          return (
            <div key={l} style={{ opacity: p, transform: `translateY(${(1 - p) * 12}px)` }}>
              <Pill size={20} pad="14px 26px" bg={on ? FG : "rgba(255,255,255,0.04)"} color={on ? "#050505" : MUTED} border={on ? FG : HAIR_S}>
                {l}
              </Pill>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 07 — OUR OWN PRODUCTS (one scene per venture, in its own theme)     */
/* ================================================================== */
const PRODUCTS = [
  {
    key: "convoke" as const,
    n: "01",
    img: "v/convoke-live.jpg",
    h: 540,
    paper: "#fdf3f3",
    ink: "#14090b",
    sub: "rgba(20,9,11,0.62)",
    pos: "50% 50%",
    origin: "0% 36%",
    z: 1.45,
    cap: "A quiet place to build",
    line: "Connecting events, communities, ideas and opportunities.",
  },
  {
    key: "candor" as const,
    n: "02",
    img: "v/candor-live.jpg",
    h: 540,
    paper: "#0d0805",
    ink: "#f3e3d0",
    sub: "rgba(243,227,208,0.62)",
    pos: "50% 50%",
    origin: "50% 45%",
    z: 1.3,
    cap: "A quieter way to meet",
    line: "Rethinking how people discover meaningful connections.",
  },
  {
    key: "verity" as const,
    n: "03",
    img: "v/verity-live.jpg",
    h: 540,
    paper: "#eef5ff",
    ink: "#0f1115",
    sub: "rgba(15,17,21,0.6)",
    pos: "50% 50%",
    origin: "50% 40%",
    z: 1.12,
    cap: "The business operating system",
    line: "Business software built around the way a business actually works.",
  },
];

const ProductName: React.FC<{ k: (typeof PRODUCTS)[number]["key"] }> = ({ k }) => {
  if (k === "convoke")
    return (
      <span style={{ fontFamily: serif, fontSize: 140, color: "#14090b", letterSpacing: "-0.03em", lineHeight: 1 }}>
        Convoke<span style={{ color: THEME.convoke.accent }}>.</span>
      </span>
    );
  if (k === "candor")
    return (
      <span style={{ fontFamily: serifItalic, fontSize: 146, color: "#f3e3d0", letterSpacing: "-0.03em", lineHeight: 1 }}>
        Candor<span style={{ color: THEME.candor.accent }}>.</span>
      </span>
    );
  return (
    <span style={{ display: "flex", alignItems: "center", gap: 28 }}>
      <VerityMark h={92} color="#0a84ff" />
      <span style={{ fontFamily: font.display, fontWeight: 300, fontSize: 124, letterSpacing: "-0.05em", color: "#0f1115", lineHeight: 1 }}>verity</span>
    </span>
  );
};

export const ProductScene: React.FC<{ i: number }> = ({ i }) => {
  const t = useT();
  const P = PRODUCTS[i];
  const th = THEME[P.key];
  const card = prog(t, 0.5, 1.5, OUT);
  const push = prog(t, 0.5, 4.2, GLIDE);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, background: P.paper }} />
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(900px 760px at 50% 36%, ${th.accent}${i === 1 ? "30" : "18"}, transparent 70%)` }} />
      <div style={{ position: "absolute", left: M, top: 72, display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ width: 44, height: 2, background: P.ink }} />
        <Mono size={20} track={0.28} color={P.ink}>
          07 — Our own products · {P.n} / 03
        </Mono>
      </div>
      <div style={{ position: "absolute", left: M, top: 130, width: BOX_W }}>
        <Rise at={0.1} dur={1.0}>
          <ProductName k={P.key} />
        </Rise>
      </div>
      <div style={{ position: "absolute", left: M, top: 320 + (1 - card) * 100, opacity: card }}>
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", inset: -30, borderRadius: 50, background: th.accent, opacity: i === 1 ? 0.18 : 0.1, filter: "blur(50px)" }} />
          <Shot src={P.img} w={BOX_W} h={P.h} pos={P.pos} origin={P.origin} zoom={mix(P.z, P.z + 0.12, push)} r={32} style={{ position: "relative", borderColor: `${th.accent}44` }} />
        </div>
        <div style={{ marginTop: 26 }}>
          <Mono size={20} track={0.26} color={th.accent}>
            {P.cap}
          </Mono>
        </div>
      </div>
      <div style={{ position: "absolute", left: M, top: 320 + P.h + 120, width: BOX_W, ...display(50, { fontWeight: 500, letterSpacing: "-0.035em", lineHeight: 1.08, color: P.sub }) }}>
        <RiseWords text={P.line} at={1.6} stagger={0.045} hi={{ communities: P.ink, connections: P.ink, actually: P.ink, business: P.ink }} />
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 08 — WHAT WE WORK ACROSS                                            */
/* ================================================================== */
/* Outline built from a dark fill + 8-way shadow: no stroke, so the font's
   overlapping contours (R, E, A) never show through. */
const OUTLINE = [[2,0],[-2,0],[0,2],[0,-2],[1.5,1.5],[-1.5,1.5],[1.5,-1.5],[-1.5,-1.5]]
  .map(([x, y]) => `${x}px ${y}px 0 #d8d8d8`)
  .join(", ");

const ROWS = [
  { text: "SOFTWARE · AI · AUTOMATION · ", dir: -1, fill: true },
  { text: "DESIGN · CREATIVE TECHNOLOGY · ", dir: 1, fill: false },
  { text: "DIGITAL EXPERIENCES · ", dir: -1, fill: true },
];

export const S8Across: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Tag n="08" label="Across the studio" />
      <div style={{ position: "absolute", left: M, top: 130 }}>
        <Rise at={0.1}>
          <Mono size={26} track={0.28} color={MUTED}>
            We work across
          </Mono>
        </Rise>
      </div>
      {ROWS.map((r, i) => {
        const p = prog(t, 0.2 + i * 0.15, 1.0 + i * 0.15, OUT);
        const rep = r.text.repeat(4);
        const shift = t * 90 * (i + 1);
        return (
          <div key={r.text} style={{ position: "absolute", left: 0, width: W, top: 200 + i * 190, height: 170, overflow: "hidden", opacity: p }}>
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                whiteSpace: "nowrap",
                fontFamily: font.display,
                fontWeight: 700,
                fontSize: 150,
                letterSpacing: "-0.04em",
                lineHeight: "170px",
                color: r.fill ? FG : "#050505",
                textShadow: r.fill ? undefined : OUTLINE,
                transform: `translateX(${r.dir < 0 ? -shift : shift - 3000}px)`,
              }}
            >
              {rep}
            </div>
          </div>
        );
      })}
      {["Sometimes it’s a product.", "Sometimes it’s a campaign.", "Sometimes it’s an idea that needs to become something real."].map((l, i) => (
        <Win key={l} a={1.8 + i * 1.5} b={i < 2 ? 3.3 + i * 1.5 : undefined}>
          <div style={{ position: "absolute", left: M, top: 800, width: BOX_W, ...display(i < 2 ? 84 : 74) }}>
            <Rise at={1.85 + i * 1.5}>{l}</Rise>
          </div>
        </Win>
      ))}
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 09 — SLOW HERO                                                      */
/* ================================================================== */
const BELIEFS = ["Things people can actually use.", "Things people remember.", "Things that move a business forward."];

export const S9Hero: React.FC = () => {
  const t = useT();
  const open = prog(t, 0, 1.5, OUT);
  return (
    <AbsoluteFill>
      <RobotCam from={14} cx={470} cy={640} scale={mix(0.92, 1.04, prog(t, 0, 6.5, GLIDE))} opacity={open} />
      <div style={{ position: "absolute", left: M, top: 100, width: BOX_W, opacity: prog(t, 0.2, 1.0) * (1 - prog(t, 3.0, 3.6)) }}>
        <Mono size={22} track={0.2} color={MUTED} style={{ lineHeight: 1.8 }}>
          We don’t believe in making things just to put them online.
        </Mono>
      </div>
      <div style={{ position: "absolute", left: 820, top: 300, width: W - 820 - M }}>
        <Mono size={22} track={0.28} color={FG}>
          We believe in building
        </Mono>
        <div style={{ marginTop: 22 }}>
          {BELIEFS.map((l, i) => {
            const at = 1.6 + i * 1.5;
            const cur = prog(t, at, at + 0.4);
            const dim = prog(t, at + 1.5, at + 1.9);
            return (
              <div key={l} style={{ ...display(58), height: 200, opacity: mix(1, 0.32, dim) * cur }}>
                <Rise at={at} dur={1.0}>
                  {l}
                </Rise>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 10 — FINALE                                                         */
/* ================================================================== */
export const S10Final: React.FC = () => {
  const t = useT();
  const beam = prog(t, 3.6, 4.2, OUT);
  const open = prog(t, 3.5, 5.0, OUT);
  return (
    <AbsoluteFill>
      <Win a={0} b={3.6}>
        <div style={{ position: "absolute", left: M, top: 300, width: BOX_W }}>
          <h1 style={display(130)}>
            <Rise at={0.1}>Ideas are</Rise>
            <Rise at={0.24}>everywhere.</Rise>
          </h1>
          <h1 style={{ ...display(130), marginTop: 50, color: MUTED }}>
            <Rise at={1.5}>Execution</Rise>
            <Rise at={1.64}>
              <span style={{ color: FG }}>isn’t.</span>
            </Rise>
          </h1>
        </div>
      </Win>
      <div style={{ position: "absolute", left: 0, top: 640, width: W, height: 3, background: "linear-gradient(90deg,transparent,#fafafa 30%,#fafafa 70%,transparent)", transform: `scaleX(${beam})`, opacity: beam * (1 - prog(t, 4.2, 5.0)), boxShadow: "0 0 60px 8px rgba(255,255,255,0.5)" }} />
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(${(1 - open) * 50}% 0 ${(1 - open) * 50}% 0)` }}>
        <RobotCam from={20} cx={470} cy={640} scale={0.95} opacity={open} />
        <div style={{ position: "absolute", left: 820, top: 330, width: W - 820 - M }}>
          <Img src={staticFile("logo-mark.png")} style={{ height: 80, width: "auto", opacity: prog(t, 4.3, 5.0) }} />
          <div style={{ ...display(88), marginTop: 22 }}>
            <Rise at={4.4} dur={0.9}>
              PlotArmour
            </Rise>
            <Rise at={4.5} dur={0.9}>
              Studio
            </Rise>
          </div>
          <div style={{ marginTop: 28, ...display(44, { fontWeight: 500, letterSpacing: "-0.035em", color: MUTED }) }}>
            <RiseWords text="We build what comes next." at={5.2} stagger={0.08} hi={{ next: FG, build: FG }} />
          </div>
          <div style={{ marginTop: 34, display: "flex", justifyContent: "flex-start", alignItems: "center", gap: 14, opacity: prog(t, 6.1, 6.7) }}>
            <span style={{ width: 10, height: 10, borderRadius: 99, background: GREEN, boxShadow: `0 0 18px ${GREEN}` }} />
            <Mono size={24} track={0.22} color={FG}>
              plotarmour.in
            </Mono>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
