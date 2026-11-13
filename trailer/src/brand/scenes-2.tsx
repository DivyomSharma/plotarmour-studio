import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile } from "remotion";
import {
  FG,
  GLIDE,
  GREEN,
  HAIR,
  HAIR_S,
  Icon,
  IN_OUT,
  MUTED,
  Marquee,
  Mono,
  OUT,
  PAL,
  PAL_LIST,
  Pop,
  Rise,
  Scribble,
  Tag,
  Typed,
  Win,
  display,
  glass,
  hand,
  mix,
  mono,
  outline,
  poster,
  prog,
  rnd,
  sans,
  serifItalic,
  useT,
} from "./kit";

/* ================================================================== */
/* 05 — Websites · platforms · products · interfaces                   */
/* ================================================================== */
const SCREENS = [
  "v/studio-home.png",
  "v/dashboard-dark.png",
  "v/crm.png",
  "v/analytics.png",
];
const WORDS = ["Websites.", "Platforms.", "Products.", "Interfaces."];
const STEP = 1.7;
const S0 = 1.0;

export const S5Build: React.FC = () => {
  const t = useT();
  const idx = Math.max(0, Math.min(3, Math.floor((t - S0) / STEP)));
  const skel = Math.max(
    ...SCREENS.map((_, k) => {
      const l = t - (S0 + k * STEP);
      return prog(l, 0, 0.25) * (1 - prog(l, 0.85, 1.3));
    }),
  );
  const sel = prog(t, 5.0, 6.4, IN_OUT);
  const chart = prog(t, 7.6, 9.0, IN_OUT);
  return (
    <AbsoluteFill>
      <Tag n="04" label="Technology" />
      <div style={{ position: "absolute", left: 120, top: 190 }}>
        <Mono
          size={22}
          track={0.26}
          style={{ display: "block", marginBottom: 14 }}
        >
          <Typed
            text="Sometimes, that means building"
            at={0.2}
            cps={40}
            caret={false}
          />
        </Mono>
        {WORDS.map((w, i) => {
          const on = i === idx && t >= S0;
          const done = i < idx;
          return (
            <div
              key={w}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                height: 112,
              }}
            >
              <span style={{ width: 54, opacity: done || on ? 1 : 0.15 }}>
                <Icon
                  name={done ? "check" : "arrow"}
                  size={44}
                  color={done ? GREEN : FG}
                  stroke={2.4}
                />
              </span>
              <Rise
                at={0.5 + i * 0.15}
                style={{
                  ...display(96),
                  color: on ? FG : done ? "#7c7c7c" : "#3a3a3a",
                }}
              >
                {w}
              </Rise>
            </div>
          );
        })}
        <Mono
          size={22}
          track={0.26}
          style={{
            display: "block",
            marginTop: 18,
            opacity: prog(t, 6.2, 6.8),
          }}
        >
          from scratch.
        </Mono>
      </div>

      <Pop at={0.4} x={1330} y={440} dur={0.8}>
        <div
          style={{
            ...glass(22),
            width: 940,
            height: 600,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              height: 52,
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "0 20px",
              borderBottom: `1px solid ${HAIR}`,
            }}
          >
            {[0, 1, 2].map((d) => (
              <span
                key={d}
                style={{
                  width: 13,
                  height: 13,
                  borderRadius: 9,
                  background: "#2a2a2a",
                }}
              />
            ))}
            <div
              style={{
                marginLeft: 20,
                padding: "6px 22px",
                borderRadius: 99,
                background: "rgba(255,255,255,0.05)",
              }}
            >
              <Mono size={15}>plotarmour.in</Mono>
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              top: 52,
              left: 0,
              right: 0,
              bottom: 0,
            }}
          >
            {SCREENS.map((s, k) => (
              <Img
                key={s}
                src={staticFile(s)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 0%",
                  opacity: prog(t, S0 + k * STEP + 0.8, S0 + k * STEP + 1.3),
                }}
              />
            ))}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "#0a0a0a",
                opacity: skel,
                padding: 36,
              }}
            >
              <div
                style={{
                  height: 34,
                  width: "45%",
                  borderRadius: 8,
                  background: "rgba(255,255,255,0.12)",
                }}
              />
              <div
                style={{
                  height: 120,
                  width: "78%",
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.07)",
                  marginTop: 26,
                }}
              />
              <div style={{ display: "flex", gap: 20, marginTop: 26 }}>
                {[0, 1, 2].map((q) => (
                  <div
                    key={q}
                    style={{
                      flex: 1,
                      height: 150,
                      borderRadius: 12,
                      background: "rgba(255,255,255,0.06)",
                    }}
                  />
                ))}
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: mix(90, 520, sel),
                top: mix(70, 260, sel),
                width: 310,
                height: mix(110, 150, sel),
                border: `2px solid ${PAL.blue}`,
                opacity: prog(t, 5.0, 5.3) * (1 - prog(t, 7.0, 7.3)),
              }}
            >
              {[
                [-6, -6],
                [304, -6],
              ].map(([x, y], q) => (
                <span
                  key={q}
                  style={{
                    position: "absolute",
                    left: x,
                    top: y,
                    width: 11,
                    height: 11,
                    background: "#fff",
                    border: `2px solid ${PAL.blue}`,
                  }}
                />
              ))}
              {[304].map((x) => (
                <span
                  key={x}
                  style={{
                    position: "absolute",
                    left: x,
                    bottom: -6,
                    width: 11,
                    height: 11,
                    background: "#fff",
                    border: `2px solid ${PAL.blue}`,
                  }}
                />
              ))}
              <span
                style={{
                  position: "absolute",
                  left: -6,
                  bottom: -6,
                  width: 11,
                  height: 11,
                  background: "#fff",
                  border: `2px solid ${PAL.blue}`,
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: -2,
                  top: -34,
                  background: PAL.blue,
                  padding: "4px 10px",
                  fontFamily: mono,
                  fontSize: 14,
                  color: "#fff",
                }}
              >
                Hero · 1440
              </span>
            </div>
          </div>
        </div>
      </Pop>

      <Win a={0.9} b={7.2}>
        <div
          style={{
            position: "absolute",
            left: 120,
            top: 820,
            width: 700,
            height: 130,
            ...glass(18),
            padding: "18px 24px",
            fontFamily: mono,
            fontSize: 22,
            lineHeight: 1.6,
            color: MUTED,
            boxSizing: "border-box",
          }}
        >
          <div>
            <Typed text="› compiling…" at={1.2} cps={22} caret={false} />
          </div>
          <div style={{ color: GREEN }}>
            <Typed text="✓ ready" at={3.2} cps={16} caret={false} />
          </div>
        </div>
      </Win>
      <Win a={7.2}>
        <div style={{ position: "absolute", left: 120, top: 800, width: 760 }}>
          <Rise
            at={7.3}
            style={{ fontFamily: serifItalic, fontSize: 70, lineHeight: 1.05 }}
          >
            technology that makes a
          </Rise>
          <Rise
            at={7.5}
            style={{
              fontFamily: serifItalic,
              fontSize: 70,
              lineHeight: 1.05,
              color: GREEN,
            }}
          >
            business work better.
          </Rise>
        </div>
      </Win>
      <Pop at={7.4} x={1560} y={790} dur={0.7}>
        <div
          style={{
            ...glass(22),
            width: 420,
            height: 230,
            padding: 24,
            boxSizing: "border-box",
          }}
        >
          <Mono size={15}>Business · working better</Mono>
          <svg
            viewBox="0 0 372 150"
            width="100%"
            height={150}
            style={{ marginTop: 10 }}
          >
            {[0, 1, 2, 3].map((b) => (
              <rect
                key={b}
                x={14 + b * 90}
                y={150 - (40 + b * 28) * chart}
                width={60}
                height={(40 + b * 28) * chart}
                rx={6}
                fill="rgba(255,255,255,0.09)"
              />
            ))}
            <path
              d="M14 120 C 90 100, 150 110, 200 70 S 320 30, 362 14"
              fill="none"
              stroke={GREEN}
              strokeWidth={5}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - chart}
            />
          </svg>
        </div>
      </Pop>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 06 — The creative side                                              */
/* ================================================================== */
const TRACKS: [string, number, number, string][] = [
  ["Motion design", 0.0, 0.42, PAL.purple],
  ["Product films", 0.16, 0.5, PAL.blue],
  ["Launch campaigns", 0.4, 0.36, PAL.orange],
  ["Social content", 0.62, 0.36, PAL.rose],
];

export const S6Creative: React.FC = () => {
  const t = useT();
  const head = prog(t, 2.4, 3.0, IN_OUT);
  const ph = prog(t, 3.6, 9.4, GLIDE);
  return (
    <AbsoluteFill>
      <Tag n="05" label="Creative" />
      <Win a={0.2} b={2.9}>
        <div style={{ position: "absolute", left: 120, top: 270 }}>
          <Rise
            at={0.3}
            style={{
              fontFamily: sans,
              fontWeight: 500,
              fontSize: 84,
              color: MUTED,
              letterSpacing: "-0.035em",
            }}
          >
            And then there’s
          </Rise>
          <div style={{ position: "relative", marginTop: 6 }}>
            <Rise
              at={0.6}
              style={{
                fontFamily: hand,
                fontSize: 250,
                lineHeight: 1,
                color: FG,
              }}
            >
              the creative side
            </Rise>
            <Scribble
              at={1.5}
              dur={0.7}
              vb="0 0 1100 30"
              d="M4 20 C 200 4, 420 28, 640 12 S 980 22, 1090 8"
              color={PAL.rose}
              w={9}
              style={{ left: 0, top: 255, width: 1100, height: 30 }}
            />
          </div>
          <Rise
            at={1.1}
            style={{ fontFamily: serifItalic, fontSize: 84, color: MUTED }}
          >
            of things.
          </Rise>
        </div>
      </Win>

      <div style={{ opacity: head }}>
        <Pop at={3.0} x={440} y={360} dur={0.8}>
          <div
            style={{
              ...glass(22),
              width: 640,
              height: 360,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                mixBlendMode: "lighten",
              }}
            >
              <OffthreadVideo
                src={staticFile("robot.mp4")}
                muted
                startFrom={90}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ position: "absolute", left: 18, top: 16 }}>
              <Mono size={14} color={FG}>
                ● REC · Product film
              </Mono>
            </div>
          </div>
        </Pop>
        <Pop at={3.3} x={960} y={350} rot={2} dur={0.8}>
          <div
            style={{
              ...glass(30),
              width: 210,
              height: 372,
              overflow: "hidden",
              position: "relative",
              border: `3px solid ${HAIR_S}`,
            }}
          >
            <Img
              src={staticFile("v/convoke-feed.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "30% 0%",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 12,
                right: 12,
                top: 12,
                display: "flex",
                gap: 5,
              }}
            >
              {[0, 1, 2].map((b) => (
                <span
                  key={b}
                  style={{
                    flex: 1,
                    height: 3,
                    background: "rgba(255,255,255,0.35)",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      display: "block",
                      height: "100%",
                      width: `${prog(t, 3.8 + b * 1.5, 5.3 + b * 1.5, GLIDE) * 100}%`,
                      background: "#fff",
                    }}
                  />
                </span>
              ))}
            </div>
          </div>
        </Pop>
        <Pop at={3.6} x={1290} y={360} rot={-3} dur={0.8}>
          <div
            style={{
              width: 290,
              height: 380,
              borderRadius: 24,
              background: "linear-gradient(160deg, #1d1d1d, #080808)",
              border: `1px solid ${HAIR_S}`,
              padding: 28,
              boxSizing: "border-box",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Mono size={16} color={PAL.orange}>
              Launch day
            </Mono>
            <div
              style={{
                ...outline(2, FG),
                fontFamily: poster,
                fontSize: 96,
                lineHeight: 0.85,
                marginTop: 20,
              }}
            >
              LAUNCH
            </div>
            <div
              style={{
                position: "absolute",
                left: 28,
                bottom: 24,
                display: "flex",
                gap: 8,
              }}
            >
              {PAL_LIST.map((c) => (
                <span
                  key={c}
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 99,
                    background: c,
                  }}
                />
              ))}
            </div>
          </div>
        </Pop>
        <Pop at={3.9} x={1640} y={350} rot={3} dur={0.8}>
          <div
            style={{
              ...glass(24),
              width: 300,
              height: 360,
              padding: 22,
              boxSizing: "border-box",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 99,
                  background: "#fff",
                }}
              />
              <div>
                <div
                  style={{
                    width: 110,
                    height: 10,
                    borderRadius: 6,
                    background: "rgba(255,255,255,0.4)",
                  }}
                />
                <div
                  style={{
                    width: 70,
                    height: 8,
                    borderRadius: 6,
                    background: "rgba(255,255,255,0.15)",
                    marginTop: 8,
                  }}
                />
              </div>
            </div>
            <Img
              src={staticFile("v/verity.png")}
              style={{
                width: "100%",
                height: 160,
                objectFit: "cover",
                borderRadius: 14,
                marginTop: 18,
              }}
            />
            <div style={{ display: "flex", gap: 18, marginTop: 20 }}>
              <Icon name="spark" size={30} color={PAL.rose} />
              <Icon name="loop" size={30} color={MUTED} />
              <Icon name="arrow" size={30} color={MUTED} />
            </div>
          </div>
        </Pop>

        <Pop at={3.2} x={960} y={760} dur={0.7}>
          <div
            style={{
              ...glass(22),
              width: 1680,
              height: 310,
              position: "relative",
              overflow: "hidden",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 260,
                right: 20,
                top: 8,
                height: 36,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: `1px solid ${HAIR}`,
              }}
            >
              {Array.from({ length: 15 }).map((_, i) => (
                <Mono key={i} size={12}>
                  {`0:${String(i * 2).padStart(2, "0")}`}
                </Mono>
              ))}
            </div>
            {TRACKS.map(([label, s, w, col], i) => {
              const grow = prog(t, 3.6 + i * 0.35, 4.6 + i * 0.35, OUT);
              return (
                <div
                  key={label}
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: 54 + i * 62,
                    height: 52,
                  }}
                >
                  <div style={{ position: "absolute", left: 24, top: 14 }}>
                    <Mono size={15} color={MUTED}>
                      {label}
                    </Mono>
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      left: 260 + s * 1400,
                      width: w * 1400 * grow,
                      top: 0,
                      height: 52,
                      borderRadius: 10,
                      background: `${col}33`,
                      border: `1.5px solid ${col}`,
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                      paddingLeft: 16,
                    }}
                  >
                    <Mono size={14} color={FG} style={{ whiteSpace: "nowrap" }}>
                      {label}
                    </Mono>
                  </div>
                </div>
              );
            })}
            <div
              style={{
                position: "absolute",
                left: 260 + ph * 1400,
                top: 0,
                bottom: 0,
                width: 2,
                background: "#fff",
                boxShadow: "0 0 18px rgba(255,255,255,0.7)",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: -7,
                  top: 0,
                  width: 16,
                  height: 14,
                  background: "#fff",
                  clipPath: "polygon(0 0,100% 0,50% 100%)",
                }}
              />
            </div>
          </div>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 07 — Brands from the beginning                                      */
/* ================================================================== */
const SWATCH = [
  PAL.blue,
  PAL.green,
  PAL.purple,
  PAL.orange,
  PAL.rose,
  PAL.yellow,
  "#fafafa",
];
const FACES = [
  { n: "Inter Tight", f: sans, w: 700, s: 150 },
  { n: "Instrument Serif", f: serifItalic, w: 400, s: 170 },
  { n: "JetBrains Mono", f: mono, w: 400, s: 130 },
];

const Tile: React.FC<{
  at: number;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  children: React.ReactNode;
}> = ({ at, x, y, w, h, label, children }) => {
  const t = useT();
  const p = prog(t, at, at + 0.8, OUT);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + (1 - p) * 50,
        width: w,
        height: h,
        boxSizing: "border-box",
        ...glass(24),
        padding: 26,
        opacity: p,
        overflow: "hidden",
      }}
    >
      <Mono
        size={15}
        track={0.28}
        style={{ position: "absolute", left: 26, top: 22 }}
      >
        {label}
      </Mono>
      {children}
    </div>
  );
};

export const S7Identity: React.FC = () => {
  const t = useT();
  const face = FACES[Math.floor(Math.max(0, t - 2.2) / 1.2) % 3];
  const you = prog(t, 3.4, 5.6, IN_OUT);
  const qs = ["Who are you?", "What do you stand for?", "How do you show up?"];
  const tags = ["Identity", "Positioning", "Presence"];
  return (
    <AbsoluteFill>
      <Tag n="06" label="Brand" />
      <div style={{ position: "absolute", left: 120, top: 165, width: 1680 }}>
        <h2
          style={display(60, {
            fontWeight: 500,
            color: MUTED,
            letterSpacing: "-0.035em",
          })}
        >
          <Rise at={0.2}>
            We also work with brands{" "}
            <span style={{ color: FG }}>right from the beginning.</span>
          </Rise>
        </h2>
      </div>

      <Tile at={0.8} x={120} y={290} w={520} h={300} label="01 · Identity">
        <svg
          viewBox="0 0 468 248"
          width="100%"
          height="100%"
          style={{ position: "absolute", left: 0, top: 0 }}
        >
          <g
            opacity={prog(t, 1.4, 2.2)}
            stroke="rgba(255,255,255,0.22)"
            fill="none"
            strokeDasharray="4 6"
          >
            <circle cx={260} cy={150} r={86 * prog(t, 1.4, 2.4, OUT)} />
            <line x1={150} y1={150} x2={370} y2={150} />
            <line x1={260} y1={50} x2={260} y2={250} />
            <rect x={175} y={60} width={170} height={180} />
          </g>
        </svg>
        <Img
          src={staticFile("logo-mark.png")}
          style={{
            position: "absolute",
            left: 211,
            top: 100,
            width: 100,
            opacity: prog(t, 1.2, 2.0),
          }}
        />
      </Tile>

      <Tile at={1.1} x={660} y={290} w={600} h={300} label="02 · Palette">
        <div
          style={{
            position: "absolute",
            left: 26,
            right: 26,
            top: 64,
            bottom: 64,
            display: "flex",
            gap: 10,
            alignItems: "flex-end",
          }}
        >
          {SWATCH.map((c, i) => (
            <div
              key={c}
              style={{
                flex: 1,
                height: `${prog(t, 1.6 + i * 0.12, 2.6 + i * 0.12, OUT) * 100}%`,
                background: c,
                borderRadius: 12,
              }}
            />
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            left: 26,
            right: 26,
            bottom: 22,
            display: "flex",
            gap: 10,
          }}
        >
          {SWATCH.map((c) => (
            <Mono key={c} size={11} style={{ flex: 1 }}>
              {c}
            </Mono>
          ))}
        </div>
      </Tile>

      <Tile at={1.4} x={1280} y={290} w={520} h={300} label="03 · Type">
        <div
          style={{
            position: "absolute",
            left: 26,
            top: 70,
            fontFamily: face.f,
            fontWeight: face.w,
            fontSize: face.s,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            color: FG,
          }}
        >
          Aa
        </div>
        <Mono
          size={15}
          color={FG}
          style={{ position: "absolute", left: 26, bottom: 22 }}
        >
          {face.n}
        </Mono>
      </Tile>

      <Tile at={1.7} x={120} y={610} w={820} h={330} label="04 · Positioning">
        <svg
          viewBox="0 0 768 270"
          width="100%"
          height="100%"
          style={{ position: "absolute", left: 0, top: 0 }}
        >
          <g stroke="rgba(255,255,255,0.25)">
            <line x1={384} y1={50} x2={384} y2={250} />
            <line x1={60} y1={150} x2={700} y2={150} />
          </g>
          {[
            [150, 210],
            [230, 90],
            [520, 220],
            [330, 190],
            [600, 120],
            [180, 160],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={9}
              fill="rgba(255,255,255,0.18)"
              opacity={prog(t, 2.2 + i * 0.1, 2.8 + i * 0.1)}
            />
          ))}
          <path
            d={`M384 150 L ${mix(384, 610, you)} ${mix(150, 80, you)}`}
            stroke={GREEN}
            strokeWidth={2}
            strokeDasharray="5 6"
          />
          <circle
            cx={mix(384, 610, you)}
            cy={mix(150, 80, you)}
            r={15}
            fill={GREEN}
          />
          <circle
            cx={mix(384, 610, you)}
            cy={mix(150, 80, you)}
            r={15 + 14 * ((t * 1.2) % 1)}
            fill="none"
            stroke={GREEN}
            opacity={1 - ((t * 1.2) % 1)}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            right: 70,
            top: 148,
            fontFamily: hand,
            fontSize: 44,
            color: GREEN,
            opacity: prog(t, 5.4, 5.9),
            transform: "rotate(-4deg)",
          }}
        >
          this is you
        </div>
      </Tile>

      <Tile at={2.0} x={960} y={610} w={840} h={330} label="05 · Presence">
        <div style={{ position: "absolute", left: 26, right: 26, top: 66 }}>
          {qs.map((q, i) => {
            const at = 3.0 + i * 1.5;
            return (
              <div
                key={q}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  height: 80,
                  borderBottom: `1px solid ${HAIR}`,
                }}
              >
                <span
                  style={{ width: 36, opacity: prog(t, at + 1.1, at + 1.4) }}
                >
                  <Icon name="check" size={32} color={GREEN} stroke={2.6} />
                </span>
                <span
                  style={{
                    fontFamily: sans,
                    fontWeight: 700,
                    fontSize: 40,
                    letterSpacing: "-0.03em",
                    color: FG,
                    flex: 1,
                  }}
                >
                  <Typed text={q} at={at} cps={26} caret={false} />
                </span>
                <Mono
                  size={15}
                  style={{ opacity: prog(t, at + 0.9, at + 1.3) }}
                >
                  {tags[i]}
                </Mono>
              </div>
            );
          })}
        </div>
      </Tile>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 08 — We build our own products too                                  */
/* ================================================================== */
export const S8Own: React.FC = () => {
  const t = useT();
  const vent = ["VERITY", "CONVOKE", "KEYSTONE", "CANDOR", "BATTALION"];
  return (
    <AbsoluteFill>
      <Tag n="07" label="Our own" />
      <Win a={0.2} b={2.9}>
        <div style={{ position: "absolute", left: 120, top: 240 }}>
          <Mono
            size={22}
            track={0.26}
            style={{ display: "block", marginBottom: 20 }}
          >
            <Typed
              text="But what makes PlotArmour Studio particularly interesting"
              at={0.3}
              cps={44}
              caret={false}
            />
          </Mono>
          <h1 style={display(150)}>
            <Rise at={0.6}>we don’t just build</Rise>
            <Rise at={0.8} style={{ color: MUTED }}>
              for other businesses.
            </Rise>
          </h1>
        </div>
      </Win>
      <Win a={2.9}>
        <div style={{ position: "absolute", left: 120, top: 230 }}>
          <h1 style={display(230)}>
            <Rise at={3.0}>We build our</Rise>
            <Rise at={3.2}>
              own products<span style={{ color: GREEN }}>,</span>
            </Rise>
          </h1>
          <Rise
            at={3.6}
            style={{
              fontFamily: serifItalic,
              fontSize: 150,
              color: MUTED,
              lineHeight: 1,
              marginTop: 14,
            }}
          >
            too.
          </Rise>
        </div>
      </Win>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 800,
          opacity: prog(t, 1.4, 2.4) * 0.9,
        }}
      >
        <Marquee
          items={vent}
          speed={150}
          style={{ gap: 70 }}
          itemStyle={{
            fontFamily: poster,
            fontSize: 190,
            letterSpacing: "0.02em",
            ...outline(2, "rgba(255,255,255,0.55)"),
          }}
        />
      </div>
      {PAL_LIST.map((c, i) => (
        <Pop
          key={c}
          at={3.4 + i * 0.12}
          x={1180 + i * 120 + rnd(i) * 40}
          y={190 + rnd(i + 4) * 40}
          drift={8}
          ph={i}
        >
          <span
            style={{
              display: "block",
              width: 18,
              height: 18,
              borderRadius: 99,
              background: c,
              boxShadow: `0 0 24px ${c}`,
            }}
          />
        </Pop>
      ))}
    </AbsoluteFill>
  );
};
