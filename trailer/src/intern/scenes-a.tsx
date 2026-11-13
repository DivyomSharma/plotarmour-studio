import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  staticFile,
  useVideoConfig,
} from "remotion";
import { font } from "../brand";
import {
  CheckIcon,
  Cursor,
  FG,
  GLIDE,
  GREEN,
  HAIR,
  HAIR_S,
  IH,
  IN_OUT,
  IW,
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
  typed,
  useSpr,
  useT,
} from "./kit";

/* ================================================================== */
/* 01 — THE PROBLEM                                                    */
/* ================================================================== */
const DONE_TASKS = [
  "Shadow the team",
  "Sit in on meetings",
  "Update the spreadsheet",
  "Attend the orientation",
];

export const S1Hook: React.FC = () => {
  const t = useT();
  const shrink = prog(t, 3.0, 4.2, IN_OUT);
  const card = useSpr(3.9);
  const done = DONE_TASKS.reduce(
    (n, _, i) => n + (t >= 4.55 + i * 0.5 ? 1 : 0),
    0,
  );
  const complete = t >= 6.35;
  const fifth = prog(t, 6.45, 7.1, OUT);
  const pulse = 0.5 + 0.5 * Math.sin(t * 5.2);
  return (
    <AbsoluteFill>
      {/* headline: starts centred, lifts to the top as the card arrives */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: IH / 2 - 130,
          textAlign: "center",
          transform: `translateY(${mix(0, -334, shrink)}px) scale(${mix(1, 0.44, shrink)})`,
          opacity: mix(1, 0.7, shrink),
        }}
      >
        <div style={{ marginBottom: 34 }}>
          <Rise at={0.05} dur={0.7}>
            <Pill dot={GREEN} size={20}>
              A question
            </Pill>
          </Rise>
        </div>
        <h1 style={display(108)}>
          <Rise at={0.25}>You know what’s weird</Rise>
          <Rise at={0.39}>about most internships?</Rise>
        </h1>
      </div>

      {/* the checklist */}
      <div
        style={{
          position: "absolute",
          left: (IW - 880) / 2,
          top: 328,
          width: 880,
          opacity: card,
          transform: `translateY(${(1 - card) * 70}px)`,
          ...glass(28, { padding: "26px 40px 22px" }),
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            height: 46,
            borderBottom: `1px solid ${HAIR}`,
            marginBottom: 8,
            paddingBottom: 14,
          }}
        >
          <Mono size={20} track={0.24}>
            The internship
          </Mono>
          <Mono size={20} track={0.24} color={complete ? GREEN : FG}>
            {complete ? "Complete" : `${done}/4`}
          </Mono>
        </div>
        {DONE_TASKS.map((label, i) => {
          const at = 4.15 + i * 0.26;
          const rowP = prog(t, at, at + 0.6, OUT);
          const chk = prog(t, 4.55 + i * 0.5, 4.8 + i * 0.5, OUT);
          return (
            <div
              key={label}
              style={{
                height: 78,
                display: "flex",
                alignItems: "center",
                gap: 26,
                opacity: rowP,
                transform: `translateY(${(1 - rowP) * 16}px)`,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 999,
                  border: `2px solid ${chk > 0.2 ? FG : "rgba(255,255,255,0.28)"}`,
                  background: `rgba(250,250,250,${chk})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CheckIcon p={chk} size={26} />
              </div>
              <span
                style={{
                  fontFamily: font.display,
                  fontWeight: 500,
                  fontSize: 36,
                  letterSpacing: "-0.02em",
                  color: `rgba(250,250,250,${mix(1, 0.5, chk)})`,
                }}
              >
                {label}
              </span>
            </div>
          );
        })}
        {/* the row that never gets ticked */}
        <div
          style={{
            height: 78,
            display: "flex",
            alignItems: "center",
            gap: 26,
            opacity: fifth,
            transform: `translateY(${(1 - fifth) * 16}px)`,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              border: `2px dashed rgba(250,250,250,${0.35 + pulse * 0.4})`,
            }}
          />
          <span
            style={{
              fontFamily: font.display,
              fontWeight: 500,
              fontSize: 36,
              letterSpacing: "-0.02em",
              color: FG,
            }}
          >
            How the business actually works
          </span>
          <span
            style={{
              marginLeft: "auto",
              fontFamily: font.mono,
              fontSize: 30,
              color: MUTED,
            }}
          >
            ?
          </span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 872,
          textAlign: "center",
          ...display(54, { fontWeight: 500, letterSpacing: "-0.03em" }),
          color: MUTED,
        }}
      >
        <RiseWords
          text="…and still no idea how it works."
          at={7.1}
          stagger={0.06}
          hi={{ no: FG, idea: FG }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 02 — THE DIFFERENCE (Spline robot, captured from the site hero)     */
/* ================================================================== */
export const Robot: React.FC<{
  from: number;
  x?: number;
  y?: number;
  scale?: number;
  reveal?: number;
  glow?: number;
}> = ({ from, x = 0, y = 0, scale = 1, reveal = 1, glow = 1 }) => {
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: IW,
        height: IH,
        transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
        opacity: reveal,
        mixBlendMode: "lighten",
        filter: `brightness(${mix(0.4, 1, glow)})`,
        WebkitMaskImage:
          "radial-gradient(ellipse 52% 60% at 50% 50%, #000 55%, transparent 100%)",
        maskImage:
          "radial-gradient(ellipse 52% 60% at 50% 50%, #000 55%, transparent 100%)",
      }}
    >
      <OffthreadVideo
        src={staticFile("robot.mp4")}
        startFrom={Math.round(from * fps)}
        muted
        style={{ width: IW, height: IH, objectFit: "cover" }}
      />
    </div>
  );
};

export const S2Turn: React.FC = () => {
  const t = useT();
  const reveal = prog(t, 0.2, 1.6, OUT);
  const drift = prog(t, 0, 5.0, GLIDE);
  return (
    <AbsoluteFill>
      <Robot
        from={3}
        x={350 - drift * 26}
        y={20}
        scale={0.92 + drift * 0.03}
        reveal={reveal}
        glow={reveal}
      />
      <div style={{ position: "absolute", left: 96, top: 262 }}>
        <h1 style={display(104)}>
          <Rise at={0.2}>So we’re doing</Rise>
          <Rise at={0.32}>things a little</Rise>
          <Rise at={0.44}>
            differently<span style={{ color: GREEN }}>.</span>
          </Rise>
        </h1>
      </div>
      <div style={{ position: "absolute", left: 96, top: 684 }}>
        <Rise at={1.25} dur={0.8}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <Img
              src={staticFile("logo-mark.png")}
              style={{ height: 58, width: "auto" }}
            />
            <span
              style={{
                fontFamily: font.display,
                fontWeight: 700,
                fontSize: 54,
                letterSpacing: "-0.035em",
                color: FG,
              }}
            >
              PlotArmour Studio
            </span>
          </div>
        </Rise>
        <div style={{ marginTop: 20 }}>
          <Rise at={1.45} dur={0.8}>
            <Mono size={20} track={0.26}>
              Bold ideas, shipped with precision.
            </Mono>
          </Rise>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 03 — THE ROLE                                                       */
/* ================================================================== */
const FEED = ["Prospect found", "Message sent", "Reply received"];

export const S3Role: React.FC = () => {
  const t = useT();
  const lift = prog(t, 3.3, 4.3, IN_OUT);
  const ctl = useSpr(3.9, { damping: 26, stiffness: 120 });
  const thumb = prog(t, 5.85, 6.55, OUT);
  const strike = prog(t, 6.0, 6.6, OUT);
  const segW = 624;
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 330,
          transformOrigin: "0 0",
          transform: `translateY(${mix(0, -148, lift)}px) scale(${mix(1, 0.66, lift)})`,
        }}
      >
        <div style={{ marginBottom: 40 }}>
          <Rise at={0.1} dur={0.7}>
            <Pill dot={GREEN} size={22} pad="16px 30px">
              Now accepting applications
            </Pill>
          </Rise>
        </div>
        <h1 style={display(138)}>
          <Rise at={0.35}>Sales &amp; Outreach</Rise>
          <Rise at={0.48}>Interns.</Rise>
        </h1>
      </div>

      {/* Watch | Do */}
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 478,
          width: segW * 2 + 12,
          height: 150,
          opacity: ctl,
          transform: `translateY(${(1 - ctl) * 40}px)`,
          ...glass(36, { padding: 6 }),
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 6,
            left: 6 + thumb * segW,
            width: segW,
            height: 136,
            borderRadius: 30,
            background: FG,
            boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
          }}
        />
        {[
          { label: "Watching someone else work", i: 0 },
          { label: "Doing the work yourself", i: 1 },
        ].map(({ label, i }) => {
          const active = i === 0 ? 1 - thumb : thumb;
          const col = Math.round(mix(160, 5, active));
          return (
            <div
              key={label}
              style={{
                position: "absolute",
                top: 6,
                left: 6 + i * segW,
                width: segW,
                height: 136,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  position: "relative",
                  fontFamily: font.display,
                  fontWeight: 600,
                  fontSize: 38,
                  letterSpacing: "-0.025em",
                  color: `rgb(${col},${col},${col})`,
                }}
              >
                {label}
                {i === 0 ? (
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "54%",
                      height: 3,
                      width: `${strike * 100}%`,
                      background: MUTED,
                    }}
                  />
                ) : null}
              </span>
            </div>
          );
        })}
      </div>

      {/* what "doing" looks like */}
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 700,
          width: segW * 2 + 12,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 16,
        }}
      >
        {FEED.map((label, i) => {
          const p = prog(t, 6.75 + i * 0.22, 7.45 + i * 0.22, OUT);
          return (
            <div
              key={label}
              style={{
                ...glass(22, { padding: "26px 28px" }),
                opacity: p,
                transform: `translateY(${(1 - p) * 24}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    background: GREEN,
                    boxShadow: `0 0 16px ${GREEN}`,
                  }}
                />
                <Mono size={16} track={0.22}>
                  0{i + 1}
                </Mono>
              </div>
              <div
                style={{
                  marginTop: 18,
                  fontFamily: font.display,
                  fontWeight: 600,
                  fontSize: 31,
                  letterSpacing: "-0.025em",
                  color: FG,
                }}
              >
                {label}
              </div>
            </div>
          );
        })}
      </div>

      <Cursor
        keys={[
          [4.6, 1150, 860],
          [5.75, 96 + segW + 12 + segW * 0.5, 478 + 90],
        ]}
        clicks={[5.85]}
        show={4.6}
        hide={7.2}
      />
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 04 — THE WORK                                                       */
/* ================================================================== */
const STAGES = [
  { n: "01", rail: "Find prospects", head: "Find prospects." },
  { n: "02", rail: "Reach out", head: "Reach out to businesses." },
  { n: "03", rail: "Start conversations", head: "Start conversations." },
  { n: "04", rail: "Follow up", head: "Follow up." },
] as const;
const ST = [0.7, 2.6, 4.5, 6.4]; // stage starts
const SL = 1.9; // stage length
const END = 8.3;

const WIN = { x: 96, y: 262, w: 1248, h: 660, rail: 300, bar: 56 };

const Swap: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({
  a,
  b,
  children,
}) => {
  const t = useT();
  const out = prog(t, b - 0.3, b, IN_OUT);
  if (t < a || out >= 0.999) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        whiteSpace: "nowrap",
        opacity: 1 - out,
        transform: `translateY(${-out * 18}px)`,
      }}
    >
      {children}
    </div>
  );
};

const Panel: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({
  a,
  b,
  children,
}) => {
  const t = useT();
  const pin = prog(t, a, a + 0.5, OUT);
  const pout = prog(t, b - 0.3, b, IN_OUT);
  const o = pin * (1 - pout);
  if (o <= 0.001) return null;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        padding: 36,
        opacity: o,
        transform: `translateX(${(1 - pin) * 30 - pout * 24}px)`,
      }}
    >
      {children}
    </div>
  );
};

const Avatar: React.FC<{ ch: string; size?: number }> = ({ ch, size = 48 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.3,
      background: "linear-gradient(160deg,#2a2a2a,#161616)",
      border: `1px solid ${HAIR_S}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: font.display,
      fontWeight: 700,
      fontSize: size * 0.42,
      color: FG,
      flexShrink: 0,
    }}
  >
    {ch}
  </div>
);

const PROSPECTS = [
  { ch: "C", name: "Café", sub: "No online ordering" },
  { ch: "D", name: "Dental clinic", sub: "No booking page" },
  { ch: "B", name: "Boutique", sub: "No online store" },
  { ch: "I", name: "Interior studio", sub: "Outdated portfolio" },
];

const FindPanel: React.FC<{ s: number }> = ({ s }) => {
  const t = useT();
  const q = typed("local businesses without a website", t, s + 0.2, 40);
  const sel = prog(t, s + 1.3, s + 1.6, OUT);
  return (
    <>
      <div
        style={{
          height: 64,
          borderRadius: 18,
          background: "#141414",
          border: `1px solid ${HAIR_S}`,
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: "0 24px",
        }}
      >
        <svg width={26} height={26} viewBox="0 0 24 24" fill="none">
          <circle cx="10.5" cy="10.5" r="6.5" stroke={MUTED} strokeWidth="2" />
          <path d="M15.5 15.5 L21 21" stroke={MUTED} strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span style={{ fontFamily: font.body, fontSize: 27, color: FG }}>
          {q}
          <span style={{ opacity: Math.floor(t * 2.4) % 2 ? 0 : 0.8 }}>|</span>
        </span>
      </div>
      <div style={{ marginTop: 22 }}>
        {PROSPECTS.map((p, i) => {
          const rp = prog(t, s + 0.85 + i * 0.12, s + 1.35 + i * 0.12, OUT);
          const isSel = i === 0;
          return (
            <div
              key={p.name}
              style={{
                height: 80,
                marginBottom: 10,
                borderRadius: 18,
                display: "flex",
                alignItems: "center",
                gap: 20,
                padding: "0 24px 0 22px",
                opacity: rp,
                transform: `translateY(${(1 - rp) * 22}px)`,
                background: isSel
                  ? `rgba(255,255,255,${0.02 + sel * 0.07})`
                  : "rgba(255,255,255,0.02)",
                border: `1px solid ${isSel && sel > 0.5 ? "rgba(255,255,255,0.5)" : HAIR}`,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  border: `2px solid ${isSel && sel > 0.2 ? FG : "rgba(255,255,255,0.25)"}`,
                  background: isSel ? `rgba(250,250,250,${sel})` : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {isSel ? <CheckIcon p={sel} size={22} /> : null}
              </div>
              <Avatar ch={p.ch} />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: font.display,
                    fontWeight: 600,
                    fontSize: 29,
                    letterSpacing: "-0.02em",
                    color: FG,
                  }}
                >
                  {p.name}
                </div>
                <div style={{ fontFamily: font.body, fontSize: 20, color: MUTED }}>
                  {p.sub}
                </div>
              </div>
              <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ width: 9, height: 9, borderRadius: 99, background: GREEN }} />
                <Mono size={15} track={0.2}>
                  Good fit
                </Mono>
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
};

const MESSAGE =
  "Hi! Noticed your café has no online ordering yet. We build sites for local businesses — can I share a quick idea?";

const ReachPanel: React.FC<{ s: number }> = ({ s }) => {
  const t = useT();
  const msg = typed(MESSAGE, t, s + 0.2, 88);
  const sent = prog(t, s + 1.62, s + 1.85, OUT);
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: 18, height: 64 }}>
        <Mono size={17} track={0.24}>
          To
        </Mono>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "8px 20px 8px 10px",
            borderRadius: 999,
            border: `1px solid ${HAIR_S}`,
            background: "rgba(255,255,255,0.04)",
          }}
        >
          <Avatar ch="C" size={36} />
          <span style={{ fontFamily: font.display, fontWeight: 600, fontSize: 24, color: FG }}>
            Café owner
          </span>
        </div>
      </div>
      <div
        style={{
          marginTop: 20,
          height: 316,
          borderRadius: 20,
          background: "#141414",
          border: `1px solid ${HAIR_S}`,
          padding: "30px 34px",
          fontFamily: font.body,
          fontSize: 31,
          lineHeight: 1.45,
          color: FG,
        }}
      >
        {msg}
        <span style={{ opacity: Math.floor(t * 2.4) % 2 ? 0 : 0.8 }}>|</span>
      </div>
      <div
        style={{
          position: "absolute",
          right: 36,
          top: 36 + 64 + 20 + 316 + 22,
          width: 200,
          height: 62,
          borderRadius: 999,
          background: sent > 0.5 ? GREEN : FG,
          color: "#050505",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          fontFamily: font.display,
          fontWeight: 700,
          fontSize: 26,
          letterSpacing: "-0.02em",
        }}
      >
        {sent > 0.5 ? (
          <>
            <CheckIcon p={sent} size={26} />
            Sent
          </>
        ) : (
          "Send  →"
        )}
      </div>
    </>
  );
};

const Bubble: React.FC<{
  side: "l" | "r";
  at: number;
  children: React.ReactNode;
  dots?: [number, number];
}> = ({ side, at, children, dots }) => {
  const t = useT();
  const p = prog(t, at, at + 0.45, OUT);
  const typing = dots ? t >= dots[0] && t < dots[1] : false;
  const shown = dots ? t >= dots[0] : t >= at;
  return (
    <div
      style={{
        display: "flex",
        justifyContent: side === "l" ? "flex-start" : "flex-end",
        marginBottom: 20,
        minHeight: 74,
      }}
    >
      {typing ? (
        <div
          style={{
            alignSelf: "center",
            display: "flex",
            gap: 9,
            padding: "22px 26px",
            borderRadius: 28,
            background: side === "l" ? "#1c1c1c" : "rgba(250,250,250,0.9)",
          }}
        >
          {[0, 1, 2].map((d) => (
            <span
              key={d}
              style={{
                width: 11,
                height: 11,
                borderRadius: 99,
                background: side === "l" ? MUTED : "#050505",
                opacity: 0.35 + 0.65 * Math.max(0, Math.sin(t * 9 - d * 0.9)),
              }}
            />
          ))}
        </div>
      ) : shown ? (
        <div
          style={{
            maxWidth: 560,
            padding: "20px 28px",
            borderRadius: 28,
            fontFamily: font.body,
            fontSize: 29,
            lineHeight: 1.3,
            background: side === "l" ? "#1c1c1c" : FG,
            color: side === "l" ? FG : "#050505",
            opacity: p,
            transform: `translateY(${(1 - p) * 20}px) scale(${mix(0.94, 1, p)})`,
            transformOrigin: side === "l" ? "0 100%" : "100% 100%",
          }}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
};

const ConversePanel: React.FC<{ s: number }> = ({ s }) => (
  <>
    <div style={{ display: "flex", alignItems: "center", gap: 16, height: 64, marginBottom: 20 }}>
      <Avatar ch="C" size={46} />
      <div>
        <div style={{ fontFamily: font.display, fontWeight: 600, fontSize: 26, color: FG }}>
          Café owner
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 8, height: 8, borderRadius: 99, background: GREEN }} />
          <Mono size={14} track={0.2}>
            Replied
          </Mono>
        </div>
      </div>
    </div>
    <Bubble side="l" at={s + 0.15}>
      Sounds interesting. What would it involve?
    </Bubble>
    <Bubble side="r" at={s + 0.95} dots={[s + 0.5, s + 0.95]}>
      Happy to explain — can I send a short proposal?
    </Bubble>
    <Bubble side="l" at={s + 1.5}>
      Yes, please do!
    </Bubble>
  </>
);

const FollowPanel: React.FC<{ s: number }> = ({ s }) => {
  const t = useT();
  const line = prog(t, s + 0.2, s + 1.1, GLIDE);
  const status = prog(t, s + 1.25, s + 1.5, OUT);
  const nodes = [
    { label: "Sent", at: 0.2 },
    { label: "Follow-up", at: 0.65 },
    { label: "Reply", at: 1.15 },
  ];
  const nudge = typed("Just checking in — did you get a chance to look?", t, s + 0.55, 46);
  const hot = status > 0.5;
  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 64 }}>
        <Mono size={17} track={0.24}>
          Outreach status
        </Mono>
        <Pill
          dot={hot ? GREEN : MUTED}
          size={16}
          pad="10px 22px"
          color={hot ? GREEN : MUTED}
          border={hot ? "rgba(34,197,94,0.5)" : HAIR_S}
        >
          {hot ? "Interested" : "Waiting"}
        </Pill>
      </div>
      <div style={{ position: "relative", height: 170, marginTop: 24 }}>
        <div style={{ position: "absolute", left: 40, right: 40, top: 30, height: 3, background: "rgba(255,255,255,0.1)" }} />
        <div
          style={{
            position: "absolute",
            left: 40,
            top: 30,
            height: 3,
            width: line * (876 - 80),
            background: FG,
          }}
        />
        {nodes.map((n, i) => {
          const x = 40 + (i * (876 - 80)) / 2;
          const p = prog(t, s + n.at, s + n.at + 0.4, OUT);
          const last = i === 2;
          return (
            <div
              key={n.label}
              style={{
                position: "absolute",
                left: x - 31,
                top: 0,
                width: 62,
                textAlign: "center",
                opacity: 0.25 + p * 0.75,
                transform: `scale(${mix(0.85, 1, p)})`,
              }}
            >
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 99,
                  background: last && hot ? GREEN : p > 0.5 ? FG : "#1c1c1c",
                  border: `2px solid ${p > 0.5 ? "transparent" : HAIR_S}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: last && hot ? "0 0 40px rgba(34,197,94,0.55)" : "none",
                }}
              >
                {i === 1 ? (
                  <svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="#050505" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 11a8 8 0 1 0-2.3 5.7" />
                    <path d="M20 4v7h-7" />
                  </svg>
                ) : (
                  <CheckIcon p={p} size={30} />
                )}
              </div>
              <div style={{ marginTop: 14, width: 200, marginLeft: -69 }}>
                <Mono size={16} track={0.2} color={p > 0.5 ? FG : MUTED}>
                  {n.label}
                </Mono>
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          marginTop: 28,
          borderRadius: 20,
          background: "#141414",
          border: `1px solid ${HAIR_S}`,
          padding: "26px 32px",
          minHeight: 118,
          fontFamily: font.body,
          fontSize: 29,
          color: FG,
          lineHeight: 1.4,
        }}
      >
        <Mono size={14} track={0.24} style={{ display: "block", marginBottom: 12 }}>
          Follow-up
        </Mono>
        {nudge}
      </div>
    </>
  );
};

const Funnel: React.FC<{ s: number }> = ({ s }) => {
  const t = useT();
  const labels = ["Find", "Reach out", "Talk", "Follow up", "Client"];
  const span = 876 - 120;
  return (
    <div style={{ position: "relative", height: "100%" }}>
      <div style={{ position: "absolute", left: 96, right: 96, top: 230 }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 34,
            height: 3,
            width: prog(t, s, s + 0.9, GLIDE) * span,
            background: FG,
          }}
        />
        {labels.map((l, i) => {
          const x = (i * span) / 4;
          const p = prog(t, s + i * 0.14, s + i * 0.14 + 0.5, OUT);
          const last = i === 4;
          const d = last ? 96 : 70;
          return (
            <div
              key={l}
              style={{
                position: "absolute",
                left: x - 50,
                top: last ? -13 : 0,
                width: 100,
                textAlign: "center",
                opacity: p,
                transform: `translateY(${(1 - p) * 20}px)`,
              }}
            >
              <div
                style={{
                  margin: "0 auto",
                  width: d,
                  height: d,
                  borderRadius: 99,
                  background: last ? GREEN : FG,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: last ? "0 0 60px rgba(34,197,94,0.6)" : "none",
                }}
              >
                <CheckIcon p={p} size={last ? 46 : 34} />
              </div>
              <div style={{ marginTop: 18, marginLeft: -40, width: 180 }}>
                <Mono size={15} track={0.2} color={last ? GREEN : FG}>
                  {l}
                </Mono>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const S4Pipeline: React.FC = () => {
  const t = useT();
  const enter = useSpr(0.0, { damping: 26, stiffness: 110 });
  const idxF =
    prog(t, ST[1] - 0.25, ST[1] + 0.2, GLIDE) +
    prog(t, ST[2] - 0.25, ST[2] + 0.2, GLIDE) +
    prog(t, ST[3] - 0.25, ST[3] + 0.2, GLIDE);
  const railOut = prog(t, END, END + 0.4, IN_OUT);
  const stageNow = ST.reduce((a, s, i) => (t >= s - 0.1 ? i : a), 0);
  return (
    <AbsoluteFill>
      {/* big kinetic verb above the window */}
      <div style={{ position: "absolute", left: 96, top: 120, ...display(70) }}>
        {STAGES.map((st, i) => (
          <Swap key={st.head} a={ST[i]} b={ST[i] + SL}>
            <Rise at={ST[i]} dur={0.7}>
              {st.head}
            </Rise>
          </Swap>
        ))}
        <Swap a={END} b={END + 2.5}>
          <Rise at={END + 0.05} dur={0.8}>
            …and learn how <span style={{ color: GREEN }}>clients are won.</span>
          </Rise>
        </Swap>
      </div>

      {/* the workspace window */}
      <div
        style={{
          position: "absolute",
          left: WIN.x,
          top: WIN.y,
          width: WIN.w,
          height: WIN.h,
          opacity: enter,
          transform: `translateY(${(1 - enter) * 50}px)`,
          overflow: "hidden",
          ...glass(30),
        }}
      >
        {/* title bar */}
        <div
          style={{
            height: WIN.bar,
            borderBottom: `1px solid ${HAIR}`,
            display: "flex",
            alignItems: "center",
            padding: "0 24px",
            gap: 10,
          }}
        >
          {[0, 1, 2].map((d) => (
            <span key={d} style={{ width: 13, height: 13, borderRadius: 99, background: "#2a2a2a" }} />
          ))}
          <div style={{ flex: 1, textAlign: "center" }}>
            <Mono size={15} track={0.26}>
              Client acquisition · PlotArmour
            </Mono>
          </div>
          <span style={{ width: 60 }} />
        </div>
        {/* rail */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: WIN.bar,
            width: WIN.rail,
            bottom: 0,
            borderRight: `1px solid ${HAIR}`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 18,
              right: 18,
              top: 28 + idxF * 104,
              height: 88,
              borderRadius: 18,
              background: "rgba(255,255,255,0.075)",
              border: `1px solid ${HAIR_S}`,
              opacity: 1 - railOut,
            }}
          />
          {STAGES.map((st, i) => {
            const isDone = t >= ST[i] + SL - 0.2;
            const isNow = stageNow === i && !isDone;
            const dn = prog(t, ST[i] + SL - 0.3, ST[i] + SL, OUT);
            return (
              <div
                key={st.n}
                style={{
                  position: "absolute",
                  left: 18,
                  right: 18,
                  top: 28 + i * 104,
                  height: 88,
                  padding: "0 26px",
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <div style={{ width: 34, height: 34, flexShrink: 0 }}>
                  {isDone ? (
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 99,
                        background: FG,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <CheckIcon p={dn} size={22} />
                    </div>
                  ) : (
                    <Mono size={18} track={0.1} color={isNow ? FG : "#5a5a5a"}>
                      {st.n}
                    </Mono>
                  )}
                </div>
                <span
                  style={{
                    fontFamily: font.display,
                    fontWeight: 600,
                    fontSize: 27,
                    letterSpacing: "-0.02em",
                    color: isNow ? FG : isDone ? "#8a8a8a" : "#5a5a5a",
                    lineHeight: 1.1,
                  }}
                >
                  {st.rail}
                </span>
              </div>
            );
          })}
        </div>
        {/* panels */}
        <div
          style={{
            position: "absolute",
            left: WIN.rail,
            top: WIN.bar,
            right: 0,
            bottom: 0,
          }}
        >
          <Panel a={ST[0]} b={ST[0] + SL}>
            <FindPanel s={ST[0]} />
          </Panel>
          <Panel a={ST[1]} b={ST[1] + SL}>
            <ReachPanel s={ST[1]} />
          </Panel>
          <Panel a={ST[2]} b={ST[2] + SL}>
            <ConversePanel s={ST[2]} />
          </Panel>
          <Panel a={ST[3]} b={ST[3] + SL}>
            <FollowPanel s={ST[3]} />
          </Panel>
          <Panel a={END} b={END + 3}>
            <Funnel s={END + 0.1} />
          </Panel>
        </div>
      </div>

      <Cursor
        keys={[
          [0.9, 1180, 900],
          [1.95, 466, 478],
          [2.5, 560, 560],
          [4.05, 1228, 818],
        ]}
        clicks={[2.0, 4.15]}
        show={0.9}
        hide={4.6}
      />
    </AbsoluteFill>
  );
};
