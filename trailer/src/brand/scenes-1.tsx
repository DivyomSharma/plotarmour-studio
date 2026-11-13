import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import {
  CW,
  CH,
  Cursor,
  FG,
  GLIDE,
  GREEN,
  HAIR,
  HAIR_S,
  Icon,
  IN_OUT,
  MUTED,
  Mono,
  OUT,
  PAL,
  PAL_LIST,
  Pill,
  Pop,
  Rise,
  Scribble,
  Shot,
  Tag,
  Typed,
  Win,
  display,
  glass,
  hand,
  mix,
  mono,
  poster,
  prog,
  rnd,
  sans,
  serifItalic,
  useT,
} from "./kit";

/** Inline (non-absolute) pop-in wrapper for chips inside flex rows. */
const InPop: React.FC<{ at: number; children: React.ReactNode }> = ({
  at,
  children,
}) => {
  const t = useT();
  const p = prog(t, at, at + 0.5, OUT);
  return (
    <span
      style={{
        display: "inline-block",
        opacity: p,
        transform: `translateY(${(1 - p) * 16}px) scale(${0.9 + p * 0.1})`,
      }}
    >
      {children}
    </span>
  );
};

/* ================================================================== */
/* 01 — Imagining vs making                                            */
/* ================================================================== */
const CARDS = [
  {
    x: 1140,
    y: 300,
    w: 380,
    h: 240,
    r: -4,
    img: "v/analytics.png",
    label: "big idea?",
  },
  {
    x: 1570,
    y: 290,
    w: 340,
    h: 220,
    r: 3,
    img: "v/crm.png",
    label: "someday…",
  },
  {
    x: 1330,
    y: 580,
    w: 440,
    h: 275,
    r: -2,
    img: "v/studio-home.png",
    label: "an app?",
  },
  {
    x: 1720,
    y: 640,
    w: 290,
    h: 190,
    r: 5,
    img: "v/projects.png",
    label: "maybe",
  },
  {
    x: 1180,
    y: 850,
    w: 360,
    h: 200,
    r: 3,
    img: "v/dashboard-dark.png",
    label: "what if…",
  },
  {
    x: 1600,
    y: 880,
    w: 380,
    h: 190,
    r: -3,
    img: "v/operations.png",
    label: "one day",
  },
];

const IdeaCards: React.FC<{ solid: boolean }> = ({ solid }) => (
  <>
    {CARDS.map((c, i) => (
      <Pop
        key={i}
        at={0.9 + i * 0.16}
        x={c.x}
        y={c.y}
        rot={c.r}
        drift={solid ? 6 : 12}
        ph={i * 1.3}
      >
        {solid ? (
          <Shot src={c.img} w={c.w} h={c.h} r={20} />
        ) : (
          <div
            style={{
              width: c.w,
              height: c.h,
              borderRadius: 20,
              border: "2px dashed rgba(255,255,255,0.3)",
              background: "rgba(255,255,255,0.02)",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {[0.28, 0.5, 0.72].map((y, k) => (
              <span
                key={k}
                style={{
                  position: "absolute",
                  left: 24,
                  width: c.w * (0.35 + k * 0.12),
                  top: c.h * y + 20,
                  borderTop: "2px dashed rgba(255,255,255,0.14)",
                }}
              />
            ))}
            <span
              style={{
                fontFamily: hand,
                fontSize: 46,
                color: "rgba(255,255,255,0.6)",
                transform: "rotate(-4deg) translateY(-20px)",
              }}
            >
              {c.label}
            </span>
          </div>
        )}
      </Pop>
    ))}
    {!solid &&
      [
        [1000, 130, 0],
        [1860, 450, 1],
        [1480, 170, 2],
        [1000, 560, 3],
      ].map(([x, y, k]) => (
        <Pop
          key={k}
          at={1.6 + k * 0.25}
          x={x}
          y={y}
          drift={14}
          ph={k * 2}
          rot={k * 7 - 10}
        >
          <div style={{ opacity: 0.55 }}>
            <Icon name="bulb" size={64} color={FG} stroke={1.4} />
          </div>
        </Pop>
      ))}
  </>
);

export const S1Imagine: React.FC = () => {
  const t = useT();
  const sp = prog(t, 5.2, 6.6, GLIDE);
  const sx = mix(-40, CW + 40, sp);
  const lineO = prog(t, 5.2, 5.3) * (1 - prog(t, 6.5, 6.7));
  const ver = (0.1 + 0.9 * prog(t, 7.2, 10.4, IN_OUT)).toFixed(1);
  return (
    <AbsoluteFill>
      <Tag n="00" label="The difference" />
      <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${sx}px)` }}>
        <IdeaCards solid={false} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{ clipPath: `inset(0 ${Math.max(0, CW - sx)}px 0 0)` }}
      >
        <IdeaCards solid />
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: sx,
          top: 0,
          width: 3,
          height: CH,
          opacity: lineO,
          background: `linear-gradient(180deg, transparent, ${GREEN}, transparent)`,
          boxShadow: `0 0 60px 8px ${GREEN}66`,
        }}
      />

      <Win a={0.3} b={5.0}>
        <div style={{ position: "absolute", left: 120, top: 300 }}>
          <Mono
            size={24}
            track={0.28}
            style={{ display: "block", marginBottom: 26 }}
          >
            <Typed
              text="There’s a big difference between"
              at={0.4}
              cps={36}
              caret={false}
            />
          </Mono>
          <h1
            style={{
              margin: 0,
              fontFamily: serifItalic,
              fontSize: 176,
              lineHeight: 0.95,
              color: "#8d8d8d",
              filter: "blur(1.5px)",
            }}
          >
            <Rise at={1.0}>imagining</Rise>
            <Rise at={1.2}>something</Rise>
          </h1>
        </div>
      </Win>

      <Win a={5.0}>
        <div style={{ position: "absolute", left: 120, top: 270 }}>
          <Rise
            at={5.1}
            style={{
              fontFamily: sans,
              fontWeight: 500,
              fontSize: 60,
              color: MUTED,
              letterSpacing: "-0.03em",
            }}
          >
            and actually
          </Rise>
          <h1 style={display(210, { marginTop: 16 })}>
            <Rise at={5.5}>making it</Rise>
            <Rise at={5.7}>
              happen<span style={{ color: GREEN }}>.</span>
            </Rise>
          </h1>
        </div>
        <div
          style={{
            position: "absolute",
            left: 120,
            top: 860,
            display: "flex",
            gap: 16,
            alignItems: "center",
          }}
        >
          {(
            [
              ["Build", PAL.green],
              ["Test", PAL.orange],
              ["Ship", PAL.blue],
            ] as const
          ).map(([l, col], i) => (
            <InPop key={l} at={7.0 + i * 0.2}>
              <Pill dot={col}>{l}</Pill>
            </InPop>
          ))}
          <Mono size={22} track={0.2} color={FG} style={{ marginLeft: 20 }}>
            v{ver}
          </Mono>
        </div>
      </Win>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 02 — Ideas are everywhere                                           */
/* ================================================================== */
const IDEAS = [
  "an app",
  "a brand",
  "a startup",
  "a platform",
  "a film",
  "a community",
  "a tool",
  "an AI agent",
  "a store",
  "a game",
  "a newsletter",
  "a marketplace",
  "a course",
  "a podcast",
  "a dashboard",
  "a product",
  "a campaign",
  "a feature",
  "a studio",
  "a movement",
];

const IdeaChip: React.FC<{ i: number }> = ({ i }) => {
  const text = IDEAS[i % IDEAS.length];
  const col = PAL_LIST[i % PAL_LIST.length];
  const k = i % 5;
  if (k === 0)
    return (
      <Pill dot={col} size={22}>
        {text}
      </Pill>
    );
  if (k === 1)
    return (
      <div
        style={{
          background: "#f6e27a",
          color: "#17140a",
          fontFamily: hand,
          fontSize: 46,
          padding: "14px 30px 18px",
          borderRadius: 6,
          boxShadow: "0 24px 50px rgba(0,0,0,0.5)",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    );
  if (k === 2)
    return (
      <span
        style={{
          fontFamily: serifItalic,
          fontSize: 70,
          color: "#cfcfcf",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </span>
    );
  if (k === 3)
    return (
      <div
        style={{
          display: "flex",
          gap: 14,
          alignItems: "center",
          padding: "16px 26px",
          borderRadius: 16,
          border: `1px solid ${HAIR_S}`,
          background: "rgba(255,255,255,0.03)",
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 34,
          letterSpacing: "-0.03em",
          color: FG,
          whiteSpace: "nowrap",
        }}
      >
        <Icon name="bulb" size={30} color={col} />
        {text}
      </div>
    );
  return (
    <span
      style={{
        fontFamily: poster,
        fontSize: 84,
        color: col,
        letterSpacing: "0.02em",
        whiteSpace: "nowrap",
      }}
    >
      {text.toUpperCase()}
    </span>
  );
};

export const S2Ideas: React.FC = () => {
  const t = useT();
  const dim = 1 - prog(t, 3.6, 4.4) * 0.45;
  const items = Array.from({ length: 38 }, (_, i) => {
    const x = 130 + rnd(i * 3 + 1) * 1660;
    let y = 150 + rnd(i * 3 + 2) * 790;
    if (Math.abs(x - CW / 2) < 640 && Math.abs(y - CH / 2) < 190) {
      y = rnd(i + 9) < 0.5 ? 150 + rnd(i + 3) * 230 : 800 + rnd(i + 5) * 140;
    }
    return {
      i,
      x,
      y,
      rot: (rnd(i * 5) - 0.5) * 16,
      sc: 0.8 + rnd(i * 7) * 0.5,
    };
  });
  return (
    <AbsoluteFill>
      <Tag n="01" label="Ideas" />
      <AbsoluteFill style={{ opacity: dim }}>
        {items.map(({ i, x, y, rot, sc }) => (
          <Pop
            key={i}
            at={0.1 + i * 0.075}
            x={x}
            y={y}
            rot={rot}
            scale={sc}
            drift={14}
            ph={i * 0.9}
          >
            <IdeaChip i={i} />
          </Pop>
        ))}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 46% 26% at 50% 50%, rgba(5,5,5,0.92), transparent 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 380,
          textAlign: "center",
        }}
      >
        <h1 style={display(196, { textAlign: "center" })}>
          <Rise at={0.5}>Ideas are</Rise>
          <Rise at={0.7}>
            everywhere<span style={{ color: GREEN }}>.</span>
          </Rise>
        </h1>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 02b — The willingness to…                                           */
/* ================================================================== */
const Row: React.FC<{
  n: string;
  at: number;
  children: React.ReactNode;
  right: React.ReactNode;
}> = ({ n, at, children, right }) => {
  const t = useT();
  const p = prog(t, at, at + 0.7, OUT);
  return (
    <div
      style={{
        position: "relative",
        height: 160,
        display: "flex",
        alignItems: "center",
        opacity: p,
        transform: `translateX(${(1 - p) * -50}px)`,
      }}
    >
      <span
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          height: 1,
          background: HAIR_S,
          width: `${p * 100}%`,
        }}
      />
      <div style={{ width: 90 }}>
        <Mono size={22} track={0.2}>
          {n}
        </Mono>
      </div>
      <div style={{ flex: 1 }}>{children}</div>
      <div
        style={{
          width: 560,
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
        }}
      >
        {right}
      </div>
    </div>
  );
};

export const S2bWill: React.FC = () => {
  const t = useT();
  const build = prog(t, 2.0, 3.4, IN_OUT);
  const ab = Math.floor(Math.max(0, t - 3.6) / 0.7) % 2 === 0;
  const retry = t > 5.9;
  const going = prog(t, 6.9, 8.6, IN_OUT);
  return (
    <AbsoluteFill>
      <Tag n="02" label="The difference" />
      <div style={{ position: "absolute", left: 120, top: 170, width: 1680 }}>
        <h2
          style={display(60, {
            color: MUTED,
            fontWeight: 500,
            letterSpacing: "-0.035em",
          })}
        >
          <Rise at={0.2}>What makes the difference is the willingness to…</Rise>
        </h2>
      </div>
      <div style={{ position: "absolute", left: 120, top: 290, width: 1680 }}>
        <Row
          n="01"
          at={1.4}
          right={
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  style={{
                    width: 26,
                    height: 54,
                    borderRadius: 6,
                    background:
                      build > i / 12 ? GREEN : "rgba(255,255,255,0.08)",
                  }}
                />
              ))}
              <Mono
                size={18}
                color={build >= 1 ? GREEN : MUTED}
                style={{ marginLeft: 14, width: 90 }}
              >
                {build >= 1 ? "Built" : "Building"}
              </Mono>
            </div>
          }
        >
          <span
            style={{
              fontFamily: poster,
              fontSize: 200,
              color: FG,
              lineHeight: 0.8,
              letterSpacing: "0.01em",
            }}
          >
            BUILD
          </span>
        </Row>
        <Row
          n="02"
          at={3.0}
          right={
            <div style={{ display: "flex", gap: 18 }}>
              {(["A", "B"] as const).map((v, i) => {
                const on = (i === 0) === ab;
                return (
                  <div
                    key={v}
                    style={{
                      width: 130,
                      height: 90,
                      borderRadius: 16,
                      border: `2px solid ${on ? PAL_LIST[i * 3] : HAIR_S}`,
                      background: on
                        ? `${PAL_LIST[i * 3]}22`
                        : "rgba(255,255,255,0.03)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: mono,
                      fontSize: 32,
                      color: on ? FG : MUTED,
                    }}
                  >
                    {v}
                  </div>
                );
              })}
            </div>
          }
        >
          <span
            style={{
              fontFamily: serifItalic,
              fontSize: 150,
              color: FG,
              lineHeight: 1,
            }}
          >
            experiment
          </span>
        </Row>
        <Row
          n="03"
          at={4.6}
          right={
            <Pill
              dot={retry ? PAL.yellow : PAL.rose}
              size={24}
              pad="18px 34px"
              color={FG}
              bg={retry ? "rgba(250,204,21,0.1)" : "rgba(225,29,72,0.12)"}
              border={retry ? PAL.yellow : PAL.rose}
            >
              {retry ? "↻ try again" : "✕ build failed"}
            </Pill>
          }
        >
          <span
            style={{
              position: "relative",
              display: "inline-block",
              fontFamily: hand,
              fontSize: 130,
              color: FG,
              lineHeight: 1,
            }}
          >
            get things wrong
            <Scribble
              at={5.1}
              dur={0.6}
              vb="0 0 700 30"
              d="M4 20 C 120 4, 260 28, 380 12 S 620 22, 696 8"
              w={7}
              style={{ left: 0, bottom: -18, width: "100%", height: 30 }}
            />
          </span>
        </Row>
        <Row
          n="04"
          at={6.2}
          right={
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  width: 300,
                  height: 14,
                  borderRadius: 99,
                  background: "rgba(255,255,255,0.08)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${going * 100}%`,
                    height: "100%",
                    background: GREEN,
                  }}
                />
              </div>
              <Pill
                dot={going >= 1 ? GREEN : undefined}
                size={20}
                color={going >= 1 ? GREEN : MUTED}
                border={going >= 1 ? GREEN : HAIR_S}
              >
                {going >= 1 ? "works" : `${Math.round(going * 100)}%`}
              </Pill>
            </div>
          }
        >
          <span
            style={{
              fontFamily: mono,
              fontSize: 96,
              color: FG,
              letterSpacing: "-0.04em",
              textTransform: "uppercase",
            }}
          >
            keep going
          </span>
          <Mono size={20} style={{ display: "block", marginTop: 6 }}>
            <Typed
              text="until something works"
              at={6.8}
              cps={22}
              caret={false}
            />
          </Mono>
        </Row>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 03 — That's the thinking behind PlotArmour Studio                   */
/* ================================================================== */
export const S3Brand: React.FC = () => {
  const t = useT();
  const ringText = "PLOTARMOUR STUDIO ✦ WE BUILD WHAT COMES NEXT ✦ ".repeat(3);
  const logo = prog(t, 0.5, 1.4, OUT);
  const sweep = prog(t, 0.6, 2.2, GLIDE);
  return (
    <AbsoluteFill>
      <svg width={CW} height={CH} style={{ position: "absolute", inset: 0 }}>
        {[150, 260, 360, 560, 760].map((r, i) => {
          const p = prog(t, 0.15 + i * 0.12, 1.3 + i * 0.12, OUT);
          return (
            <circle
              key={r}
              cx={CW / 2}
              cy={CH / 2}
              r={r * (0.55 + 0.45 * p)}
              fill="none"
              stroke={`rgba(255,255,255,${(0.2 - i * 0.03) * p})`}
              strokeWidth={1.5}
              strokeDasharray={i % 2 ? "4 10" : undefined}
            />
          );
        })}
        <g
          transform={`rotate(${t * 3} ${CW / 2} ${CH / 2})`}
          opacity={prog(t, 0.6, 1.6)}
        >
          {Array.from({ length: 120 }).map((_, i) => {
            const a = (i / 120) * Math.PI * 2;
            const long = i % 5 === 0;
            const r1 = 478;
            const r2 = long ? 506 : 492;
            return (
              <line
                key={i}
                x1={CW / 2 + Math.cos(a) * r1}
                y1={CH / 2 + Math.sin(a) * r1}
                x2={CW / 2 + Math.cos(a) * r2}
                y2={CH / 2 + Math.sin(a) * r2}
                stroke={long ? FG : "rgba(255,255,255,0.35)"}
                strokeWidth={long ? 2 : 1}
              />
            );
          })}
        </g>
        <defs>
          <path
            id="ringpath"
            d={`M ${CW / 2 - 430} ${CH / 2} a 430 430 0 1 1 860 0 a 430 430 0 1 1 -860 0`}
          />
        </defs>
        <g
          transform={`rotate(${-t * 7} ${CW / 2} ${CH / 2})`}
          opacity={0.24 * prog(t, 0.8, 1.8)}
        >
          <text fill={FG} fontFamily={mono} fontSize={24} letterSpacing={9}>
            <textPath href="#ringpath">{ringText}</textPath>
          </text>
        </g>
      </svg>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 130,
          textAlign: "center",
        }}
      >
        <Mono size={28} track={0.3} color={FG}>
          <Typed
            text="That’s the thinking behind"
            at={0.3}
            cps={34}
            caret={false}
          />
        </Mono>
      </div>

      <div
        style={{
          position: "absolute",
          left: CW / 2 - 90,
          top: 300,
          width: 180,
          opacity: logo,
          transform: `scale(${mix(0.6, 1, logo)})`,
          filter: `drop-shadow(0 0 ${40 * logo}px rgba(255,255,255,0.35))`,
        }}
      >
        <Img src={staticFile("logo-mark.png")} style={{ width: 180 }} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 640,
          textAlign: "center",
        }}
      >
        <h1
          style={display(158, {
            textAlign: "center",
            textShadow: "0 0 60px #050505, 0 0 30px #050505",
          })}
        >
          <Rise at={1.5}>PlotArmour Studio</Rise>
        </h1>
      </div>
      <div
        style={{
          position: "absolute",
          left: mix(-300, CW + 300, sweep),
          top: 0,
          width: 280,
          height: CH,
          transform: "skewX(-18deg)",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)",
          opacity: sweep < 1 ? 1 : 0,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 04 — Technology · Design · Creative                                 */
/* ================================================================== */
const COL_W = 540;
const Col: React.FC<{
  i: number;
  n: string;
  word: React.ReactNode;
  kind: string;
  children: React.ReactNode;
}> = ({ i, n, word, kind, children }) => {
  const t = useT();
  const at = 0.5 + i * 0.5;
  const p = prog(t, at, at + 0.9, OUT);
  const out = prog(t, 6.1, 6.7, IN_OUT);
  const dot = PAL_LIST[(i * 2 + 1) % 6];
  return (
    <div
      style={{
        position: "absolute",
        left: 120 + i * (COL_W + 30),
        top: 210,
        width: COL_W,
        height: 600,
        boxSizing: "border-box",
        ...glass(30),
        padding: 36,
        opacity: p * (1 - out),
        transform: `translateY(${(1 - p) * 70 + out * -20}px) scale(${1 - out * 0.05})`,
        filter: out > 0 ? `blur(${out * 8}px)` : undefined,
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Mono size={18} track={0.28}>
          {n} / {kind}
        </Mono>
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 99,
            background: dot,
            boxShadow: `0 0 16px ${dot}`,
          }}
        />
      </div>
      <div style={{ marginTop: 22 }}>{word}</div>
      <div style={{ marginTop: 26 }}>{children}</div>
    </div>
  );
};

export const S4Disciplines: React.FC = () => {
  const t = useT();
  const curve = prog(t, 1.6, 3.0, IN_OUT);
  const tc = Math.floor(Math.max(0, t - 2.4) * 24);
  const play = prog(t, 2.4, 6.0, GLIDE);
  const ctaP = prog(t, 8.6, 8.9, OUT);
  return (
    <AbsoluteFill>
      <Tag n="03" label="What we do" />
      <Col
        i={0}
        n="01"
        kind="Technology"
        word={
          <span style={{ ...display(86), display: "block" }}>Technology</span>
        }
      >
        <div
          style={{
            background: "#080808",
            border: `1px solid ${HAIR}`,
            borderRadius: 16,
            padding: "22px 24px",
            fontFamily: mono,
            fontSize: 24,
            lineHeight: 1.7,
            whiteSpace: "pre",
            height: 230,
            boxSizing: "border-box",
          }}
        >
          <span style={{ color: "#c792ea" }}>const</span> idea ={" "}
          <span style={{ color: "#82aaff" }}>design</span>();
          {"\n"}
          <span style={{ color: "#82aaff" }}>ship</span>(
          <span style={{ color: "#82aaff" }}>build</span>(idea));
          {"\n"}
          <span style={{ color: MUTED }}>
            <Typed text="// ✓ live" at={2.2} cps={14} />
          </span>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          {["Web", "AI", "Automation"].map((l, k) => (
            <InPop key={l} at={2.6 + k * 0.2}>
              <Pill size={17} pad="10px 18px" dot={PAL_LIST[k + 1]}>
                {l}
              </Pill>
            </InPop>
          ))}
        </div>
      </Col>
      <Col
        i={1}
        n="02"
        kind="Design"
        word={
          <span
            style={{
              fontFamily: serifItalic,
              fontSize: 118,
              lineHeight: 1,
              display: "block",
            }}
          >
            Design
          </span>
        }
      >
        <div
          style={{
            position: "relative",
            height: 230,
            background: "#080808",
            border: `1px solid ${HAIR}`,
            borderRadius: 16,
            overflow: "hidden",
          }}
        >
          <svg viewBox="0 0 468 230" width="100%" height="100%">
            <path
              d="M30 190 C 130 10, 330 10, 438 180"
              fill="none"
              stroke={FG}
              strokeWidth={4}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - curve}
            />
            <g opacity={curve}>
              <line
                x1="30"
                y1="190"
                x2="130"
                y2="40"
                stroke="rgba(255,255,255,0.3)"
              />
              <line
                x1="438"
                y1="180"
                x2="330"
                y2="40"
                stroke="rgba(255,255,255,0.3)"
              />
              <circle
                cx="130"
                cy="40"
                r="7"
                fill="none"
                stroke={PAL.blue}
                strokeWidth={2.5}
              />
              <circle
                cx="330"
                cy="40"
                r="7"
                fill="none"
                stroke={PAL.blue}
                strokeWidth={2.5}
              />
              <rect x="23" y="183" width="14" height="14" fill="#fff" />
              <rect x="431" y="173" width="14" height="14" fill="#fff" />
            </g>
          </svg>
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 24 }}>
          {PAL_LIST.map((col, k) => (
            <InPop key={col} at={2.6 + k * 0.12}>
              <span
                style={{
                  display: "block",
                  width: 54,
                  height: 54,
                  borderRadius: 99,
                  background: col,
                }}
              />
            </InPop>
          ))}
        </div>
      </Col>
      <Col
        i={2}
        n="03"
        kind="Creative"
        word={
          <span
            style={{
              fontFamily: poster,
              fontSize: 124,
              lineHeight: 0.9,
              display: "block",
              letterSpacing: "0.02em",
            }}
          >
            CREATIVE
          </span>
        }
      >
        <div
          style={{
            position: "relative",
            height: 230,
            borderRadius: 16,
            overflow: "hidden",
            border: `1px solid ${HAIR}`,
          }}
        >
          <Img
            src={staticFile("v/candor-hero.png")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.7))",
            }}
          />
          <div style={{ position: "absolute", left: 18, bottom: 40 }}>
            <Icon name="play" size={34} color={FG} />
          </div>
          <div style={{ position: "absolute", right: 18, bottom: 40 }}>
            <Mono size={16} color={FG}>
              00:00:{String(Math.floor(tc / 24)).padStart(2, "0")}:
              {String(tc % 24).padStart(2, "0")}
            </Mono>
          </div>
          <div
            style={{
              position: "absolute",
              left: 18,
              right: 18,
              bottom: 18,
              height: 4,
              background: "rgba(255,255,255,0.25)",
              borderRadius: 4,
            }}
          >
            <div
              style={{
                width: `${play * 100}%`,
                height: "100%",
                background: FG,
                borderRadius: 4,
              }}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          {["Motion", "Film", "Social"].map((l, k) => (
            <InPop key={l} at={2.8 + k * 0.2}>
              <Pill size={17} pad="10px 18px" dot={PAL_LIST[k + 3]}>
                {l}
              </Pill>
            </InPop>
          ))}
        </div>
      </Col>

      <Win a={6.5}>
        <div style={{ position: "absolute", left: 120, top: 270 }}>
          <Rise
            at={6.6}
            style={{
              fontFamily: serifItalic,
              fontSize: 108,
              color: MUTED,
              lineHeight: 1,
            }}
          >
            helping turn ideas into
          </Rise>
          <h2 style={display(176, { marginTop: 10 })}>
            <Rise at={6.85}>products and</Rise>
            <Rise at={7.05}>experiences</Rise>
          </h2>
          <Rise
            at={7.4}
            style={{
              fontFamily: serifItalic,
              fontSize: 108,
              lineHeight: 1.05,
              marginTop: 10,
            }}
          >
            people can actually use.
          </Rise>
        </div>
        <Pop at={7.8} x={1560} y={860}>
          <div
            style={{
              padding: "26px 54px",
              borderRadius: 999,
              background: ctaP > 0.5 ? GREEN : FG,
              color: "#050505",
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 40,
              letterSpacing: "-0.02em",
              display: "flex",
              gap: 14,
              alignItems: "center",
              boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
            }}
          >
            {ctaP > 0.5 ? (
              <Icon name="check" size={40} color="#050505" stroke={3} />
            ) : null}
            {ctaP > 0.5 ? "Done" : "Use it"}
          </div>
        </Pop>
        <Cursor
          keys={[
            [7.4, 1300, 640],
            [8.5, 1560, 868],
          ]}
          clicks={[8.6]}
          show={7.4}
          hide={9.4}
        />
      </Win>
    </AbsoluteFill>
  );
};
