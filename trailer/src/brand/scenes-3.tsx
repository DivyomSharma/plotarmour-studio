import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import {
  CH,
  CW,
  FG,
  GREEN,
  Icon,
  IN_OUT,
  MUTED,
  Marquee,
  Mono,
  OUT,
  PAL,
  PAL_LIST,
  Pill,
  Pop,
  Reveal,
  Rise,
  Strike,
  Tag,
  Typed,
  VerityMark,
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
  serif,
  serifItalic,
  useT,
} from "./kit";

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
        transform: `translateY(${(1 - p) * 16}px)`,
      }}
    >
      {children}
    </span>
  );
};

/* ================================================================== */
/* 09 — Convoke                                                        */
/* ================================================================== */
export const S9Convoke: React.FC = () => {
  const t = useT();
  const INK = "#1a0a0c";
  const ACC = "#7b0014";
  const card = prog(t, 0.9, 2.0, OUT);
  return (
    <AbsoluteFill>
      <Reveal bg="#fdf3f3" cx={72} cy={50} />
      <Tag n="08" label="Convoke" color={INK} at={0.8} />
      <div style={{ position: "absolute", left: 120, top: 230 }}>
        <h1
          style={{
            margin: 0,
            fontFamily: serif,
            fontSize: 250,
            lineHeight: 0.95,
            color: INK,
            letterSpacing: "-0.03em",
          }}
        >
          <Rise at={1.0}>
            Convoke<span style={{ color: ACC }}>.</span>
          </Rise>
        </h1>
        <div
          style={{
            marginTop: 28,
            fontFamily: sans,
            fontWeight: 500,
            fontSize: 52,
            letterSpacing: "-0.03em",
            color: "#4b3a3d",
            width: 820,
            lineHeight: 1.15,
          }}
        >
          <Rise at={1.6}>bringing events, communities,</Rise>
          <Rise at={1.8}>and opportunities together.</Rise>
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 44 }}>
          {["Events", "Communities", "Opportunities"].map((l, i) => (
            <InPop key={l} at={2.6 + i * 0.25}>
              <span
                style={{
                  fontFamily: mono,
                  fontSize: 22,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: ACC,
                  border: `1.5px solid ${ACC}`,
                  padding: "14px 26px",
                  borderRadius: 99,
                  display: "block",
                }}
              >
                {l}
              </span>
            </InPop>
          ))}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 1000,
          top: 250,
          width: 800,
          height: 500,
          opacity: card,
          transform: `perspective(1800px) rotateY(${mix(-30, -13, card)}deg) rotateX(4deg) translateY(${(1 - card) * 60}px)`,
          borderRadius: 24,
          overflow: "hidden",
          boxShadow:
            "0 60px 120px rgba(123,0,20,0.28), 0 0 0 1px rgba(0,0,0,0.06)",
        }}
      >
        <Img
          src={staticFile("v/convoke-live.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Pop
          key={i}
          at={2.4 + i * 0.2}
          x={1020 + i * 150}
          y={820 + (i % 2) * 40}
          drift={10}
          ph={i * 1.4}
        >
          <span
            style={{
              display: "block",
              width: 62,
              height: 62,
              borderRadius: 99,
              background: i % 2 ? ACC : "#e9b7bd",
              border: "4px solid #fdf3f3",
            }}
          />
        </Pop>
      ))}
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 10 — Verity                                                         */
/* ================================================================== */
const FLOW = ["Records", "Workflows", "Teams", "Decisions"];
export const S10Verity: React.FC = () => {
  const t = useT();
  const INK = "#0b1220";
  const ACC = "#0a84ff";
  const card = prog(t, 0.9, 2.0, OUT);
  const dot = prog(t, 3.0, 6.0, IN_OUT);
  return (
    <AbsoluteFill>
      <Reveal bg="#eef5ff" cx={30} cy={50} />
      <Tag n="09" label="Verity" color={INK} at={0.8} />
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 220,
          display: "flex",
          alignItems: "center",
          gap: 34,
          opacity: prog(t, 0.9, 1.5),
        }}
      >
        <VerityMark h={150} color={ACC} />
        <span
          style={{
            fontFamily: sans,
            fontWeight: 300,
            fontSize: 230,
            letterSpacing: "-0.05em",
            color: INK,
            lineHeight: 1,
          }}
        >
          verity
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 470,
          width: 860,
          fontFamily: sans,
          fontWeight: 500,
          fontSize: 56,
          letterSpacing: "-0.03em",
          color: "#3b4658",
          lineHeight: 1.12,
        }}
      >
        <Rise at={1.5}>business software designed</Rise>
        <Rise at={1.7}>around how businesses</Rise>
        <Rise at={1.9}>
          <span style={{ color: ACC }}>actually operate.</span>
        </Rise>
      </div>
      <div
        style={{
          position: "absolute",
          left: 1060,
          top: 230,
          width: 740,
          height: 462,
          opacity: card,
          transform: `perspective(1800px) rotateY(${mix(30, 12, card)}deg) rotateX(3deg) translateY(${(1 - card) * 60}px)`,
          borderRadius: 22,
          overflow: "hidden",
          boxShadow:
            "0 60px 120px rgba(10,132,255,0.25), 0 0 0 1px rgba(0,0,0,0.05)",
        }}
      >
        <Img
          src={staticFile("v/verity-live.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 120,
          right: 120,
          top: 800,
          height: 6,
          background: "rgba(10,132,255,0.15)",
          borderRadius: 6,
        }}
      >
        <div
          style={{
            width: `${dot * 100}%`,
            height: "100%",
            background: ACC,
            borderRadius: 6,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 120,
          right: 120,
          top: 740,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {FLOW.map((f, i) => {
          const on = dot >= i / 3 - 0.01;
          return (
            <span
              key={f}
              style={{
                fontFamily: mono,
                fontSize: 22,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "12px 24px",
                borderRadius: 99,
                background: on ? ACC : "#fff",
                color: on ? "#fff" : "#6b7a90",
                border: `1.5px solid ${ACC}`,
                opacity: prog(t, 2.6 + i * 0.2, 3.0 + i * 0.2),
              }}
            >
              {f}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 11 — Same thinking · the stack · understand first                   */
/* ================================================================== */
const ROWS: { w: string[]; s: React.CSSProperties; sp: number; dir: 1 | -1 }[] =
  [
    {
      w: ["SOFTWARE"],
      s: { fontFamily: poster, fontSize: 190, color: FG },
      sp: 230,
      dir: 1,
    },
    {
      w: ["AI"],
      s: {
        fontFamily: sans,
        fontWeight: 700,
        fontSize: 150,
        letterSpacing: "-0.04em",
        ...outline(2, FG),
      },
      sp: 190,
      dir: -1,
    },
    {
      w: ["AUTOMATION"],
      s: { fontFamily: serifItalic, fontSize: 170, color: "#bdbdbd" },
      sp: 240,
      dir: 1,
    },
    {
      w: ["DESIGN"],
      s: {
        fontFamily: mono,
        fontSize: 120,
        color: PAL.green,
        letterSpacing: "-0.04em",
      },
      sp: 170,
      dir: -1,
    },
    {
      w: ["CREATIVE TECHNOLOGY"],
      s: { fontFamily: hand, fontSize: 180, color: PAL.orange },
      sp: 210,
      dir: 1,
    },
  ];

export const S11Same: React.FC = () => {
  const t = useT();
  const join = prog(t, 0.8, 3.0, IN_OUT);
  const circles = (1 - prog(t, 4.0, 4.7, IN_OUT)) * prog(t, 0.2, 0.9);
  const rows = prog(t, 4.4, 5.4, OUT);
  const dim = 1 - prog(t, 7.2, 8.0) * 0.9;
  const circ: [string, string, number, string][] = [
    ["Convoke", "#7b0014", mix(560, 790, join), serif],
    ["Verity", "#0a84ff", mix(1360, 1130, join), sans],
  ];
  return (
    <AbsoluteFill>
      <Tag n="10" label="Same thinking" />
      <div style={{ opacity: circles }}>
        {circ.map(([label, col, cx, ff]) => (
          <div
            key={label}
            style={{
              position: "absolute",
              left: cx - 270,
              top: 330,
              width: 540,
              height: 540,
              borderRadius: 999,
              background: col,
              opacity: 0.55,
              mixBlendMode: "screen",
              display: "flex",
              alignItems: "center",
              justifyContent: label === "Convoke" ? "flex-start" : "flex-end",
              padding: "0 70px",
              boxSizing: "border-box",
              fontFamily: ff,
              fontSize: 64,
              color: "#fff",
            }}
          >
            {label}
          </div>
        ))}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 560,
            textAlign: "center",
            opacity: prog(t, 2.8, 3.4),
            fontFamily: hand,
            fontSize: 90,
            color: FG,
          }}
        >
          same thinking
        </div>
      </div>
      <Win a={0.3} b={4.4}>
        <div style={{ position: "absolute", left: 120, top: 200 }}>
          <h2
            style={display(70, {
              fontWeight: 500,
              color: MUTED,
              letterSpacing: "-0.035em",
            })}
          >
            <Rise at={0.4}>Each is solving a different problem,</Rise>
            <Rise at={2.4} style={{ color: FG }}>
              but the thinking behind it is the same.
            </Rise>
          </h2>
        </div>
      </Win>

      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: rows * dim,
          overflow: "hidden",
        }}
      >
        {ROWS.map((r, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 0,
              top: 120 + i * 170,
              transform: `translateX(${(1 - rows) * (i % 2 ? 300 : -300)}px)`,
            }}
          >
            <Marquee
              items={r.w}
              speed={r.sp}
              dir={r.dir}
              copies={10}
              itemStyle={r.s}
              style={{ gap: 80 }}
            />
          </div>
        ))}
      </div>
      <AbsoluteFill
        style={{
          opacity: prog(t, 7.2, 7.9),
          background:
            "radial-gradient(ellipse 60% 34% at 50% 50%, rgba(5,5,5,0.94), transparent 100%)",
        }}
      />
      <Win a={7.3}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 380,
            textAlign: "center",
          }}
        >
          <h2 style={display(112, { textAlign: "center" })}>
            <Rise at={7.4}>Understand the problem</Rise>
            <Rise at={7.55}>
              first<span style={{ color: GREEN }}>.</span>
            </Rise>
          </h2>
          <Rise
            at={8.6}
            style={{
              fontFamily: serifItalic,
              fontSize: 96,
              color: MUTED,
              marginTop: 24,
              textAlign: "center",
            }}
          >
            then build something that makes sense.
          </Rise>
        </div>
      </Win>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 12 — Useful · working · details                                     */
/* ================================================================== */
export const S12Details: React.FC = () => {
  const t = useT();
  const on = prog(t, 5.3, 5.6, OUT);
  const snap = prog(t, 7.6, 8.1, OUT);
  const hi = prog(t, 4.2, 4.8, OUT);
  return (
    <AbsoluteFill>
      <Tag n="11" label="Details" />
      <Win a={0.2} b={3.7}>
        <div style={{ position: "absolute", left: 120, top: 260 }}>
          <Mono
            size={24}
            track={0.26}
            style={{ display: "block", marginBottom: 24 }}
          >
            <Typed
              text="Because at the end of the day,"
              at={0.3}
              cps={36}
              caret={false}
            />
          </Mono>
          <h2
            style={display(104, { fontWeight: 500, letterSpacing: "-0.045em" })}
          >
            <Rise at={1.0} style={{ color: MUTED }}>
              it’s not just about making
            </Rise>
            <Rise at={1.15}>
              something <Strike at={2.0}>look good</Strike>
            </Rise>
            <Rise at={1.5} style={{ color: MUTED }}>
              or <Strike at={2.8}>getting it out there</Strike>.
            </Rise>
          </h2>
        </div>
      </Win>

      <Win a={3.9}>
        <div style={{ position: "absolute", left: 120, top: 190 }}>
          <Rise
            at={4.0}
            style={{
              fontFamily: sans,
              fontWeight: 500,
              fontSize: 64,
              color: MUTED,
              letterSpacing: "-0.035em",
            }}
          >
            It’s about creating something
          </Rise>
          <div
            style={{
              position: "relative",
              display: "inline-block",
              marginTop: 10,
            }}
          >
            <span
              style={{
                position: "absolute",
                left: -10,
                right: -10,
                top: "50%",
                bottom: "8%",
                background: GREEN,
                opacity: 0.85,
                transform: `scaleX(${hi})`,
                transformOrigin: "left",
              }}
            />
            <h2 style={{ ...display(240), position: "relative" }}>
              <Rise
                at={4.15}
                style={{ paddingTop: "0.2em", marginTop: "-0.15em" }}
              >
                useful.
              </Rise>
            </h2>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 36,
              marginTop: 36,
            }}
          >
            <Rise at={5.0} style={display(120, { fontWeight: 500 })}>
              making it work.
            </Rise>
            <div
              style={{
                width: 150,
                height: 76,
                borderRadius: 99,
                background: on > 0.5 ? GREEN : "rgba(255,255,255,0.14)",
                position: "relative",
                opacity: prog(t, 5.0, 5.4),
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: 8,
                  left: mix(8, 82, on),
                  width: 60,
                  height: 60,
                  borderRadius: 99,
                  background: "#fff",
                }}
              />
            </div>
          </div>
          <Rise
            at={6.6}
            style={{ fontFamily: serifItalic, fontSize: 120, marginTop: 24 }}
          >
            getting the details right.
          </Rise>
        </div>

        <Pop at={6.4} x={1560} y={600} dur={0.7}>
          <div
            style={{
              ...glass(26),
              width: 520,
              height: 380,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Mono size={14} style={{ position: "absolute", left: 22, top: 18 }}>
              8px grid · aligned
            </Mono>
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            {[150, 214].map((y) => (
              <span
                key={y}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: y,
                  height: 1,
                  background: "#ff3d81",
                }}
              />
            ))}
            {[110, 410].map((x) => (
              <span
                key={x}
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: x,
                  width: 1,
                  background: "#ff3d81",
                }}
              />
            ))}
            <div
              style={{
                position: "absolute",
                left: 110 + (1 - snap) * -26,
                top: 150,
                width: 300,
                height: 64,
                borderRadius: 14,
                background: "#fafafa",
                color: "#050505",
                fontFamily: sans,
                fontWeight: 700,
                fontSize: 26,
                letterSpacing: "-0.02em",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              Start a project
            </div>
            <Mono
              size={13}
              color="#ff3d81"
              style={{ position: "absolute", left: 24, top: 160 }}
            >
              {snap > 0.9 ? "24" : "18"}
            </Mono>
            <Mono
              size={13}
              color="#ff3d81"
              style={{ position: "absolute", left: 200, top: 236 }}
            >
              R 14
            </Mono>
            <span
              style={{
                position: "absolute",
                right: 24,
                bottom: 20,
                opacity: snap,
              }}
            >
              <Pill
                dot={GREEN}
                size={14}
                pad="8px 16px"
                color={GREEN}
                border={GREEN}
              >
                pixel-perfect
              </Pill>
            </span>
          </div>
        </Pop>
      </Win>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 13 — A lot more to build                                            */
/* ================================================================== */
const NODES = [
  "Verity",
  "Convoke",
  "Keystone",
  "Candor",
  "Battalion",
  "+",
  "+",
  "+",
];
export const S13More: React.FC = () => {
  const t = useT();
  const line = prog(t, 1.6, 4.4, IN_OUT);
  return (
    <AbsoluteFill>
      <Tag n="12" label="Next" />
      <div style={{ position: "absolute", left: 120, top: 190 }}>
        <Mono
          size={22}
          track={0.26}
          style={{ display: "block", marginBottom: 18 }}
        >
          <Typed
            text="That’s what we’re working towards at PlotArmour Studio."
            at={0.2}
            cps={44}
            caret={false}
          />
        </Mono>
        <h1 style={display(170)}>
          <Rise at={0.8}>And we’ve got a lot</Rise>
          <Rise
            at={1.0}
            style={{
              fontFamily: serifItalic,
              fontWeight: 400,
              letterSpacing: "-0.02em",
              color: MUTED,
            }}
          >
            more to build.
          </Rise>
        </h1>
      </div>
      <div
        style={{
          position: "absolute",
          left: 160,
          right: 160,
          top: 770,
          height: 3,
          background: "rgba(255,255,255,0.1)",
        }}
      >
        <div
          style={{ width: `${line * 100}%`, height: "100%", background: FG }}
        />
      </div>
      {NODES.map((n, i) => {
        const x = 160 + (i * (CW - 320)) / (NODES.length - 1);
        const filled = i < 5;
        const shown = prog(t, 1.6 + i * 0.35, 2.1 + i * 0.35);
        const pulse = filled ? 0 : 0.5 + 0.5 * Math.sin(t * 3 + i);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - 70,
              top: 755,
              width: 140,
              textAlign: "center",
              opacity: shown,
            }}
          >
            <span
              style={{
                display: "block",
                margin: "0 auto",
                width: 34,
                height: 34,
                borderRadius: 99,
                background: filled ? PAL_LIST[i % 6] : "transparent",
                border: filled
                  ? "none"
                  : `2px dashed rgba(255,255,255,${0.35 + pulse * 0.4})`,
                boxShadow: filled ? `0 0 28px ${PAL_LIST[i % 6]}` : undefined,
              }}
            />
            <Mono
              size={filled ? 16 : 26}
              color={filled ? FG : MUTED}
              style={{ display: "block", marginTop: 20 }}
            >
              {n}
            </Mono>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 14 — End card                                                       */
/* ================================================================== */
export const S14End: React.FC = () => {
  const t = useT();
  const logo = prog(t, 0.3, 1.2, OUT);
  const black = prog(t, 8.0, 9.0, IN_OUT);
  return (
    <AbsoluteFill>
      <svg width={CW} height={CH} style={{ position: "absolute", inset: 0 }}>
        {[0, 1, 2, 3].map((k) => {
          const ph = (t * 0.35 + k * 0.25) % 1;
          return (
            <circle
              key={k}
              cx={CW / 2}
              cy={CH / 2}
              r={120 + ph * 760}
              fill="none"
              stroke={`rgba(255,255,255,${0.22 * (1 - ph)})`}
              strokeWidth={1.5}
            />
          );
        })}
      </svg>
      {Array.from({ length: 36 }).map((_, i) => {
        const y = (((rnd(i * 2) * CH - t * (14 + rnd(i) * 26)) % CH) + CH) % CH;
        return (
          <span
            key={i}
            style={{
              position: "absolute",
              left: rnd(i * 2 + 1) * CW,
              top: y,
              width: 4 + rnd(i + 3) * 6,
              height: 4 + rnd(i + 3) * 6,
              borderRadius: 99,
              background: PAL_LIST[i % 6],
              opacity: 0.55 * prog(t, 0.4, 1.4),
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          left: CW / 2 - 70,
          top: 200,
          width: 140,
          opacity: logo,
          transform: `scale(${mix(0.7, 1, logo)})`,
          filter: "drop-shadow(0 0 40px rgba(255,255,255,0.4))",
        }}
      >
        <Img src={staticFile("logo-mark.png")} style={{ width: 140 }} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 410,
          textAlign: "center",
        }}
      >
        <h1 style={display(196, { textAlign: "center" })}>
          <Rise at={0.9}>
            PlotArmour Studio<span style={{ color: GREEN }}>.</span>
          </Rise>
        </h1>
        <Rise
          at={1.7}
          style={{
            fontFamily: serifItalic,
            fontSize: 112,
            marginTop: 22,
            textAlign: "center",
            color: "#d8d8d8",
          }}
        >
          We build what comes next.
        </Rise>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 850,
          textAlign: "center",
          opacity: prog(t, 2.6, 3.2),
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            padding: "20px 44px",
            borderRadius: 99,
            background: FG,
            color: "#050505",
            fontFamily: mono,
            fontSize: 34,
            letterSpacing: "0.06em",
          }}
        >
          plotarmour.in
          <Icon name="arrow" size={34} color="#050505" stroke={2.4} />
        </span>
      </div>
      <AbsoluteFill style={{ background: "#050505", opacity: black }} />
    </AbsoluteFill>
  );
};
