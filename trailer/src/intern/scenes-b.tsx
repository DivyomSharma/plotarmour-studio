import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { font } from "../brand";
import { Robot } from "./scenes-a";
import {
  CheckIcon,
  Cursor,
  FG,
  GLIDE,
  GREEN,
  HAIR,
  HAIR_S,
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
  useSpr,
  useT,
} from "./kit";

const PAPER = "#f3f1ea";
const INK = "#0d0d0d";

/** Fades/slides a block in at `a` and out at `b`. */
const Phase: React.FC<{
  a: number;
  b: number;
  children: React.ReactNode;
}> = ({ a, b, children }) => {
  const t = useT();
  const p = prog(t, a, a + 0.55, OUT);
  const q = prog(t, b - 0.4, b, IN_OUT);
  const o = p * (1 - q);
  if (o <= 0.001) return null;
  const blur = (1 - p) * 6 + q * 6;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: o,
        transform: `translateY(${(1 - p) * 26 - q * 18}px)`,
        filter: blur > 0.2 ? `blur(${blur}px)` : undefined,
      }}
    >
      {children}
    </div>
  );
};

/* ================================================================== */
/* 05 — THE STUDIO: idea → website → store → solution                   */
/* ================================================================== */
const T_BUILD = 2.7;
const T_WEB = 3.6;
const T_SHOP = 5.4;
const T_APP = 7.0;

const Box: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  sk?: boolean;
  fill?: string;
  children?: React.ReactNode;
}> = ({
  x,
  y,
  w,
  h,
  r = 16,
  sk,
  fill = "rgba(255,255,255,0.05)",
  children,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: r,
      border: sk ? "2px dashed rgba(255,255,255,0.38)" : `1px solid ${HAIR}`,
      background: sk ? "transparent" : fill,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {children}
  </div>
);

const Scribble: React.FC<{ x: number; y: number; w: number; n?: number }> = ({
  x,
  y,
  w,
  n = 1,
}) => (
  <svg
    width={w}
    height={n * 30 + 8}
    style={{ position: "absolute", left: x, top: y, overflow: "visible" }}
    fill="none"
    stroke="rgba(255,255,255,0.42)"
    strokeWidth={2.4}
    strokeLinecap="round"
  >
    {Array.from({ length: n }).map((_, i) => {
      const yy = 10 + i * 30;
      let d = `M0 ${yy}`;
      const step = 22;
      for (let k = 0; k * step < w - step; k++) {
        d += ` q ${step / 2} ${k % 2 ? 7 : -7} ${step} 0`;
      }
      return <path key={i} d={d} />;
    })}
  </svg>
);

const WebLayout: React.FC<{ sk?: boolean }> = ({ sk }) => (
  <>
    <Box x={40} y={26} w={50} h={50} r={14} sk={sk} fill="#fafafa" />
    {[130, 230, 330].map((x) =>
      sk ? (
        <Scribble key={x} x={x} y={40} w={70} />
      ) : (
        <div
          key={x}
          style={{
            position: "absolute",
            left: x,
            top: 46,
            width: 70,
            height: 12,
            borderRadius: 6,
            background: "rgba(255,255,255,0.22)",
          }}
        />
      ),
    )}
    <Box x={1040} y={30} w={168} h={46} r={23} sk={sk} fill="#fafafa" />
    {sk ? (
      <Scribble x={44} y={134} w={560} n={2} />
    ) : (
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 112,
          ...display(74),
          width: 640,
        }}
      >
        Your idea,
        <br />
        <span style={{ color: MUTED }}>live.</span>
      </div>
    )}
    {sk ? (
      <Scribble x={44} y={300} w={460} n={2} />
    ) : (
      <>
        <div
          style={{
            position: "absolute",
            left: 40,
            top: 306,
            width: 420,
            height: 12,
            borderRadius: 6,
            background: "rgba(255,255,255,0.2)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 40,
            top: 336,
            width: 340,
            height: 12,
            borderRadius: 6,
            background: "rgba(255,255,255,0.14)",
          }}
        />
      </>
    )}
    <Box x={40} y={392} w={200} h={62} r={31} sk={sk} fill="#fafafa">
      {!sk && (
        <span
          style={{
            fontFamily: font.display,
            fontWeight: 700,
            fontSize: 24,
            color: "#050505",
          }}
        >
          Get started
        </span>
      )}
    </Box>
    <Box x={258} y={392} w={160} h={62} r={31} sk={sk} />
    <Box
      x={720}
      y={112}
      w={488}
      h={372}
      r={26}
      sk={sk}
      fill="linear-gradient(150deg,#262626,#101010)"
    >
      {!sk && (
        <>
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 60,
              width: 150,
              height: 150,
              borderRadius: 99,
              background: "linear-gradient(160deg,#fafafa,#8a8a8a)",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 56,
              bottom: 56,
              width: 210,
              height: 120,
              borderRadius: 22,
              background: "rgba(255,255,255,0.1)",
              border: `1px solid ${HAIR_S}`,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 90,
              top: 70,
              width: 120,
              height: 12,
              borderRadius: 6,
              background: GREEN,
            }}
          />
        </>
      )}
    </Box>
  </>
);

const ShopLayout: React.FC<{ s: number; cart: number; added: number }> = ({
  s,
  cart,
  added,
}) => {
  const t = useT();
  return (
    <>
      <Box x={36} y={24} w={48} h={48} r={14} fill="#fafafa" />
      <Box x={116} y={26} w={560} h={44} r={22} />
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 42,
          width: 170,
          height: 12,
          borderRadius: 6,
          background: "rgba(255,255,255,0.2)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 36,
          top: 22,
          width: 54,
          height: 54,
        }}
      >
        <svg
          width={54}
          height={54}
          viewBox="0 0 24 24"
          fill="none"
          stroke={FG}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 4h2l2.2 10.2a1.6 1.6 0 0 0 1.6 1.3h7.4a1.6 1.6 0 0 0 1.6-1.2L19.5 8H6.2" />
          <circle cx="9.5" cy="19.2" r="1.2" />
          <circle cx="16.5" cy="19.2" r="1.2" />
        </svg>
        {cart > 0 ? (
          <div
            style={{
              position: "absolute",
              right: -4,
              top: -2,
              width: 26,
              height: 26,
              borderRadius: 99,
              background: GREEN,
              color: "#050505",
              fontFamily: font.display,
              fontWeight: 700,
              fontSize: 17,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${mix(1.5, 1, prog(t, added, added + 0.35, OUT))})`,
            }}
          >
            {cart}
          </div>
        ) : null}
      </div>
      {[0, 1, 2, 3].map((i) => {
        const p = prog(t, s + 0.25 + i * 0.1, s + 0.8 + i * 0.1, OUT);
        const x = 36 + i * 300;
        const hue = [
          "linear-gradient(150deg,#2b2b2b,#121212)",
          "linear-gradient(150deg,#3a3a3a,#161616)",
          "linear-gradient(150deg,#262626,#0e0e0e)",
          "linear-gradient(150deg,#333,#141414)",
        ][i];
        const isAdded = i === 1 && t >= added;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: 112,
              width: 276,
              height: 398,
              borderRadius: 22,
              border: `1px solid ${HAIR}`,
              background: "rgba(255,255,255,0.03)",
              overflow: "hidden",
              opacity: p,
              transform: `translateY(${(1 - p) * 30}px)`,
            }}
          >
            <div style={{ height: 232, background: hue, position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  left: 70,
                  top: 44,
                  width: 136,
                  height: 136,
                  borderRadius: i % 2 ? 28 : 99,
                  background: "linear-gradient(160deg,#fafafa,#7a7a7a)",
                  opacity: 0.9 - i * 0.12,
                }}
              />
            </div>
            <div style={{ padding: "20px 22px" }}>
              <div
                style={{
                  width: 150,
                  height: 14,
                  borderRadius: 7,
                  background: "rgba(255,255,255,0.24)",
                }}
              />
              <div
                style={{
                  width: 80,
                  height: 12,
                  borderRadius: 6,
                  background: "rgba(255,255,255,0.13)",
                  marginTop: 14,
                }}
              />
              <div
                style={{
                  marginTop: 20,
                  height: 44,
                  borderRadius: 22,
                  background: isAdded ? GREEN : FG,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: font.display,
                  fontWeight: 700,
                  fontSize: 21,
                  color: "#050505",
                  gap: 8,
                }}
              >
                {isAdded ? (
                  <>
                    <CheckIcon p={prog(t, added, added + 0.3)} size={22} />
                    Added
                  </>
                ) : (
                  "Add to cart"
                )}
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

const AppLayout: React.FC<{ s: number }> = ({ s }) => {
  const t = useT();
  const bars = [0.34, 0.5, 0.42, 0.66, 0.58, 0.82, 0.74, 0.96];
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 92,
          borderRight: `1px solid ${HAIR}`,
        }}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 24,
              top: 28 + i * 70,
              width: 44,
              height: 44,
              borderRadius: 13,
              background: i === 0 ? FG : "rgba(255,255,255,0.08)",
            }}
          />
        ))}
      </div>
      {[0, 1, 2].map((i) => {
        const p = prog(t, s + 0.2 + i * 0.1, s + 0.75 + i * 0.1, OUT);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 124 + i * 366,
              top: 28,
              width: 344,
              height: 128,
              borderRadius: 22,
              border: `1px solid ${HAIR}`,
              background: "rgba(255,255,255,0.04)",
              padding: "22px 26px",
              opacity: p,
              transform: `translateY(${(1 - p) * 22}px)`,
            }}
          >
            <div
              style={{
                width: 100,
                height: 12,
                borderRadius: 6,
                background: "rgba(255,255,255,0.2)",
              }}
            />
            <div
              style={{
                width: 140,
                height: 30,
                borderRadius: 8,
                background: i === 2 ? GREEN : FG,
                marginTop: 18,
                opacity: i === 2 ? 1 : 0.92,
              }}
            />
            <svg
              width={290}
              height={26}
              style={{ marginTop: 10 }}
              fill="none"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth={2.4}
              strokeLinecap="round"
            >
              <path d="M0 20 C 40 6, 70 24, 110 12 S 190 4, 240 10 S 280 6, 290 2" />
            </svg>
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 124,
          top: 180,
          width: 760,
          height: 330,
          borderRadius: 22,
          border: `1px solid ${HAIR}`,
          background: "rgba(255,255,255,0.03)",
          padding: "26px 30px",
        }}
      >
        <div
          style={{
            width: 150,
            height: 12,
            borderRadius: 6,
            background: "rgba(255,255,255,0.2)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 30,
            right: 30,
            bottom: 26,
            height: 220,
            display: "flex",
            alignItems: "flex-end",
            gap: 18,
          }}
        >
          {bars.map((h, i) => {
            const p = prog(t, s + 0.5 + i * 0.07, s + 1.2 + i * 0.07, OUT);
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${h * p * 100}%`,
                  borderRadius: 10,
                  background:
                    i === bars.length - 1
                      ? GREEN
                      : "linear-gradient(180deg,#fafafa,#8a8a8a)",
                }}
              />
            );
          })}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 908,
          top: 180,
          width: 300,
          height: 330,
          borderRadius: 22,
          border: `1px solid ${HAIR}`,
          background: "rgba(255,255,255,0.03)",
          padding: "26px 26px",
        }}
      >
        {[0, 1, 2, 3].map((i) => {
          const p = prog(t, s + 0.7 + i * 0.12, s + 1.2 + i * 0.12, OUT);
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                height: 66,
                opacity: p,
                transform: `translateX(${(1 - p) * 20}px)`,
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.12)",
                }}
              />
              <div>
                <div
                  style={{
                    width: 110 - i * 8,
                    height: 12,
                    borderRadius: 6,
                    background: "rgba(255,255,255,0.26)",
                  }}
                />
                <div
                  style={{
                    width: 70,
                    height: 10,
                    borderRadius: 5,
                    background: "rgba(255,255,255,0.12)",
                    marginTop: 9,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export const S5Make: React.FC = () => {
  const t = useT();
  const win = useSpr(0.35, { damping: 30, stiffness: 90 });
  const build = prog(t, T_BUILD, T_WEB, IN_OUT);
  const tag =
    t < T_BUILD
      ? "Idea"
      : t < T_SHOP
        ? "Website"
        : t < T_APP
          ? "E-commerce"
          : "Digital solution";
  const url =
    t < T_BUILD
      ? "sketch"
      : t < T_SHOP
        ? "yourbrand.com"
        : t < T_APP
          ? "yourstore.com/shop"
          : "app.yourbusiness.com";
  const active = t < T_BUILD ? -1 : t < T_SHOP ? 0 : t < T_APP ? 1 : 2;
  const cart = t >= 6.35 ? 1 : 0;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 96, top: 120, ...display(86) }}>
        <Rise at={0.2}>
          <span style={{ color: MUTED }}>Ideas into </span>real things.
        </Rise>
      </div>

      <div
        style={{
          position: "absolute",
          left: 96,
          top: 262,
          width: 1248,
          perspective: 2200,
        }}
      >
        <div
          style={{
            height: 604,
            opacity: win,
            transform: `rotateX(${(1 - win) * 12}deg) translateY(${(1 - win) * 60}px)`,
            transformOrigin: "50% 100%",
            overflow: "hidden",
            ...glass(30),
          }}
        >
          <div
            style={{
              height: 56,
              borderBottom: `1px solid ${HAIR}`,
              display: "flex",
              alignItems: "center",
              padding: "0 24px",
              gap: 10,
            }}
          >
            {[0, 1, 2].map((d) => (
              <span
                key={d}
                style={{
                  width: 13,
                  height: 13,
                  borderRadius: 99,
                  background: "#2a2a2a",
                }}
              />
            ))}
            <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
              <div
                style={{
                  padding: "8px 28px",
                  borderRadius: 99,
                  background: "rgba(255,255,255,0.05)",
                  border: `1px solid ${HAIR}`,
                  minWidth: 340,
                  textAlign: "center",
                }}
              >
                <Mono size={15} track={0.14} color={FG}>
                  {url}
                </Mono>
              </div>
            </div>
            <div style={{ width: 170, textAlign: "right" }}>
              <Mono size={14} track={0.24} color={t < T_BUILD ? MUTED : GREEN}>
                {tag}
              </Mono>
            </div>
          </div>

          <div style={{ position: "relative", height: 548 }}>
            {/* sketch → built website, revealed by a scan line */}
            <Phase a={0.6} b={T_SHOP}>
              <div
                style={{ position: "absolute", inset: 0, opacity: 1 - build }}
              >
                <WebLayout sk />
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  clipPath: `inset(0 ${(1 - build) * 100}% 0 0)`,
                }}
              >
                <WebLayout />
              </div>
              {build > 0.01 && build < 0.99 ? (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: `${build * 100}%`,
                    width: 3,
                    background: FG,
                    boxShadow: "0 0 40px 6px rgba(255,255,255,0.55)",
                  }}
                />
              ) : null}
            </Phase>
            <Phase a={T_SHOP} b={T_APP}>
              <ShopLayout s={T_SHOP} cart={cart} added={6.35} />
            </Phase>
            <Phase a={T_APP} b={99}>
              <AppLayout s={T_APP} />
            </Phase>
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 96,
          top: 902,
          display: "flex",
          gap: 16,
        }}
      >
        {["Websites", "E-commerce", "Digital solutions"].map((l, i) => {
          const on = active === i;
          const p = prog(t, 0.9 + i * 0.12, 1.5 + i * 0.12, OUT);
          return (
            <div
              key={l}
              style={{ opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}
            >
              <Pill
                size={19}
                pad="14px 28px"
                bg={on ? FG : "rgba(255,255,255,0.04)"}
                color={on ? "#050505" : MUTED}
                border={on ? FG : HAIR_S}
              >
                {l}
              </Pill>
            </div>
          );
        })}
      </div>

      <Cursor
        keys={[
          [5.9, 1100, 800],
          [6.3, 508, 758],
        ]}
        clicks={[6.35]}
        show={5.9}
        hide={7.0}
      />
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 06 — THE PAY                                                        */
/* ================================================================== */
const WORK = [0.2, 0.34, 0.3, 0.52, 0.66, 0.9];

export const S6Paid: React.FC = () => {
  const t = useT();
  const card = useSpr(0.5, { damping: 28, stiffness: 100 });
  const chartW = 540;
  const chartH = 330;
  const bw = 52;
  const gap =
    (chartW - WORK.length * bw * 2 - 10 * WORK.length) / (WORK.length - 1);
  const pts = WORK.map((h, i) => {
    const x = i * (bw * 2 + 10 + gap) + bw + 5;
    return [x, chartH - h * chartH] as const;
  });
  const lineP = prog(t, 1.9, 4.2, GLIDE);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  const [lx, ly] = pts[pts.length - 1];
  const dot = prog(t, 4.0, 4.5, OUT);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 96, top: 250 }}>
        <h1 style={display(220)}>
          <Rise at={0.2} dur={1.0}>
            Paid<span style={{ color: GREEN }}>.</span>
          </Rise>
        </h1>
        <div style={{ marginTop: 18, ...display(76, { color: MUTED }) }}>
          <Rise at={1.0}>
            <span style={{ color: FG }}>Incentive</span>-based.
          </Rise>
        </div>
        <div
          style={{
            marginTop: 64,
            width: 520,
            ...display(46, {
              fontWeight: 500,
              letterSpacing: "-0.03em",
              lineHeight: 1.12,
              color: MUTED,
            }),
          }}
        >
          <RiseWords
            text="Your work translates directly into earnings."
            at={2.7}
            stagger={0.07}
            hi={{ work: FG, earnings: GREEN }}
          />
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 700,
          top: 250,
          width: 644,
          height: 640,
          opacity: card,
          transform: `translateY(${(1 - card) * 60}px)`,
          ...glass(30, { padding: "34px 40px" }),
        }}
      >
        <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{ width: 16, height: 16, borderRadius: 5, background: FG }}
            />
            <Mono size={16} track={0.2} color={FG}>
              Your work
            </Mono>
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                width: 16,
                height: 16,
                borderRadius: 5,
                background: GREEN,
              }}
            />
            <Mono size={16} track={0.2} color={FG}>
              Your earnings
            </Mono>
          </span>
        </div>
        <div
          style={{
            position: "relative",
            marginTop: 40,
            height: chartH,
            width: chartW,
          }}
        >
          {[0.25, 0.5, 0.75, 1].map((g) => (
            <div
              key={g}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: chartH - g * chartH,
                height: 1,
                background: "rgba(255,255,255,0.07)",
              }}
            />
          ))}
          {WORK.map((h, i) => {
            const x = i * (bw * 2 + 10 + gap);
            const pw = prog(t, 1.2 + i * 0.3, 1.9 + i * 0.3, OUT);
            const pe = prog(t, 1.45 + i * 0.3, 2.15 + i * 0.3, OUT);
            return (
              <React.Fragment key={i}>
                <div
                  style={{
                    position: "absolute",
                    left: x,
                    bottom: 0,
                    width: bw,
                    height: h * chartH * pw,
                    borderRadius: 10,
                    background: FG,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: x + bw + 10,
                    bottom: 0,
                    width: bw,
                    height: h * chartH * pe,
                    borderRadius: 10,
                    background: GREEN,
                  }}
                />
              </React.Fragment>
            );
          })}
          <svg
            width={chartW}
            height={chartH}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              overflow: "visible",
            }}
            fill="none"
          >
            <path
              d={d}
              stroke={GREEN}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - lineP}
              style={{ filter: "drop-shadow(0 0 10px rgba(34,197,94,0.7))" }}
            />
          </svg>
          <div
            style={{
              position: "absolute",
              left: lx - 14,
              top: ly - 14,
              width: 28,
              height: 28,
              borderRadius: 99,
              background: GREEN,
              opacity: dot,
              transform: `scale(${dot})`,
              boxShadow:
                "0 0 0 8px rgba(34,197,94,0.25), 0 0 36px rgba(34,197,94,0.8)",
            }}
          />
        </div>
        <div
          style={{
            marginTop: 26,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Mono size={14} track={0.2}>
            Each close
          </Mono>
          <Mono size={14} track={0.2} color="#5a5a5a">
            Illustrative
          </Mono>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 07 — THE PROOF                                                      */
/* ================================================================== */
const Lines: React.FC<{ n: number }> = ({ n }) => {
  const w = [1, 0.94, 0.98, 0.82, 0.96, 0.9, 0.6];
  return (
    <>
      {Array.from({ length: n }).map((_, i) => (
        <div
          key={i}
          style={{
            height: 11,
            width: `${w[i % w.length] * 100}%`,
            borderRadius: 6,
            background: "rgba(13,13,13,0.16)",
            marginBottom: 15,
          }}
        />
      ))}
    </>
  );
};

export const S7Proof: React.FC = () => {
  const t = useT();
  const cert = useSpr(0.55, { damping: 24, stiffness: 90 });
  const lor = useSpr(2.0, { damping: 24, stiffness: 90 });
  const meter = prog(t, 3.5, 4.9, GLIDE);
  const unlocked = prog(t, 4.85, 5.3, OUT);
  const sig = prog(t, 5.0, 5.7, GLIDE);
  const chip1 = prog(t, 1.4, 2.0);
  const chip2 = prog(t, 3.0, 3.6);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 96, top: 120, ...display(86) }}>
        <Rise at={0.2}>
          Proof <span style={{ color: MUTED }}>of work.</span>
        </Rise>
      </div>

      {/* certificate */}
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 330,
          width: 680,
          height: 470,
          background: PAPER,
          borderRadius: 18,
          boxShadow:
            "0 50px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.15)",
          opacity: cert,
          transform: `translateY(${(1 - cert) * 120}px) rotate(${mix(-9, -3, cert)}deg)`,
          padding: 20,
        }}
      >
        <div
          style={{
            height: "100%",
            border: `2px solid ${INK}`,
            borderRadius: 10,
            padding: "30px 38px",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Img
              src={staticFile("logo-mark-black.png")}
              style={{ height: 34, width: "auto" }}
            />
            <span
              style={{
                fontFamily: font.display,
                fontWeight: 700,
                fontSize: 25,
                color: INK,
                letterSpacing: "-0.03em",
              }}
            >
              PlotArmour Studio
            </span>
          </div>
          <div style={{ marginTop: 40 }}>
            <Mono size={15} track={0.3} color="#555">
              Certificate of internship
            </Mono>
          </div>
          <div style={{ ...display(56, { color: INK, marginTop: 14 }) }}>
            Sales &amp; Outreach
          </div>
          <div style={{ marginTop: 34, width: "58%" }}>
            <Mono size={13} track={0.24} color="#777">
              Awarded to
            </Mono>
            <div
              style={{
                height: 3,
                background: INK,
                marginTop: 30,
                opacity: 0.75,
              }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              right: 38,
              bottom: 30,
              width: 104,
              height: 104,
              borderRadius: 99,
              border: `2px solid ${INK}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 99,
                border: `1px dashed ${INK}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Img
                src={staticFile("logo-mark-black.png")}
                style={{ height: 38, width: "auto" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* letter of recommendation */}
      <div
        style={{
          position: "absolute",
          left: 820,
          top: 262,
          width: 524,
          height: 640,
          background: PAPER,
          borderRadius: 18,
          boxShadow:
            "0 50px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.15)",
          opacity: lor,
          transform: `translateY(${(1 - lor) * 140}px) rotate(${mix(8, 2.5, lor)}deg)`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "40px 44px",
            filter: `blur(${(1 - unlocked) * 7}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Img
              src={staticFile("logo-mark-black.png")}
              style={{ height: 30, width: "auto" }}
            />
            <span
              style={{
                fontFamily: font.display,
                fontWeight: 700,
                fontSize: 22,
                color: INK,
                letterSpacing: "-0.03em",
              }}
            >
              PlotArmour Studio
            </span>
          </div>
          <div
            style={{
              ...display(40, { color: INK, marginTop: 36, lineHeight: 1.04 }),
            }}
          >
            Letter of
            <br />
            Recommendation
          </div>
          <div style={{ marginTop: 34 }}>
            <Lines n={7} />
          </div>
          <svg
            width={200}
            height={60}
            viewBox="0 0 200 60"
            fill="none"
            style={{ marginTop: 8 }}
          >
            <path
              d="M6 40 C 20 8, 34 8, 30 34 S 52 54, 66 22 S 86 14, 92 38 S 118 50, 130 26 S 160 20, 192 34"
              stroke={INK}
              strokeWidth={3}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - sig}
            />
          </svg>
        </div>
        {/* performance lock */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(8,8,8,0.88)",
            opacity: 1 - unlocked,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
          }}
        >
          <svg
            width={64}
            height={64}
            viewBox="0 0 24 24"
            fill="none"
            stroke={FG}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="5" y="11" width="14" height="9" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          <div style={{ width: 340 }}>
            <div style={{ marginBottom: 14 }}>
              <Mono size={15} track={0.22} color={FG}>
                Performance
              </Mono>
            </div>
            <div
              style={{
                height: 8,
                borderRadius: 4,
                background: "rgba(255,255,255,0.18)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${meter * 100}%`,
                  background: GREEN,
                  borderRadius: 4,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 96,
          top: 836,
          opacity: chip1,
          transform: `translateY(${(1 - chip1) * 14}px)`,
        }}
      >
        <Pill size={19} pad="14px 28px">
          Internship certificate
        </Pill>
      </div>
      <div
        style={{
          position: "absolute",
          left: 820,
          top: 924,
          opacity: chip2,
          transform: `translateY(${(1 - chip2) * 14}px)`,
        }}
      >
        <Pill
          size={17}
          pad="12px 24px"
          dot={unlocked > 0.5 ? GREEN : MUTED}
          color={unlocked > 0.5 ? FG : MUTED}
        >
          Based on performance
        </Pill>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 08 — THE FIT                                                        */
/* ================================================================== */
const TRAITS = [
  "Good with people",
  "A clear communicator",
  "Fine hearing “no”",
];
const NOS = ["Not interested.", "Maybe later.", "No."];

export const S8Fit: React.FC = () => {
  const t = useT();
  const yes = useSpr(5.7, { damping: 14, stiffness: 140 });
  const ring = prog(t, 5.75, 6.5, OUT);
  return (
    <AbsoluteFill>
      {/* A — traits */}
      <Phase a={0.1} b={4.2}>
        <div style={{ position: "absolute", left: 96, top: 170 }}>
          <Mono size={22} track={0.28}>
            So if you’re…
          </Mono>
        </div>
        <div style={{ position: "absolute", left: 96, top: 250 }}>
          {TRAITS.map((label, i) => {
            const at = 0.4 + i * 1.15;
            const chk = prog(t, at + 0.5, at + 0.8, OUT);
            return (
              <div
                key={label}
                style={{
                  height: 190,
                  display: "flex",
                  alignItems: "center",
                  gap: 36,
                }}
              >
                <div
                  style={{
                    width: 74,
                    height: 74,
                    borderRadius: 99,
                    flexShrink: 0,
                    border: `3px solid ${chk > 0.2 ? FG : "rgba(255,255,255,0.28)"}`,
                    background: `rgba(250,250,250,${chk})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <CheckIcon p={chk} size={46} stroke={3} />
                </div>
                <h2
                  style={display(96, {
                    letterSpacing: "-0.045em",
                    whiteSpace: "nowrap",
                  })}
                >
                  <Rise at={at}>{label}</Rise>
                </h2>
              </div>
            );
          })}
        </div>
      </Phase>

      {/* B — the "no"s, then the yes */}
      <Phase a={4.1} b={6.5}>
        {NOS.map((n, i) => {
          const at = 4.3 + i * 0.45;
          const p = prog(t, at, at + 0.55, OUT);
          const fade = i < 2 ? mix(1, 0.4, prog(t, at + 0.5, at + 1.0)) : 1;
          return (
            <div
              key={n}
              style={{
                position: "absolute",
                left: 96 + i * 40,
                top: 250 + i * 128,
                padding: "26px 52px",
                borderRadius: 999,
                background: "#1c1c1c",
                border: `1px solid ${HAIR_S}`,
                fontFamily: font.display,
                fontWeight: 600,
                fontSize: 66,
                letterSpacing: "-0.035em",
                color: FG,
                opacity: p * fade,
                transform: `translateX(${(1 - p) * 220}px)`,
              }}
            >
              {n}
            </div>
          );
        })}
        <div
          style={{
            position: "absolute",
            left: IW - 96 - 460,
            top: 640,
            width: 460,
            opacity: Math.min(1, yes * 3),
            transform: `scale(${mix(0.6, 1, yes)})`,
            transformOrigin: "100% 50%",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -2,
              borderRadius: 999,
              border: `3px solid ${GREEN}`,
              opacity: 0.7 * (1 - ring),
              transform: `scale(${mix(1, 1.45, ring)})`,
            }}
          />
          <div
            style={{
              padding: "34px 0",
              textAlign: "center",
              borderRadius: 999,
              background: GREEN,
              color: "#050505",
              fontFamily: font.display,
              fontWeight: 700,
              fontSize: 120,
              letterSpacing: "-0.05em",
              lineHeight: 1,
              boxShadow: "0 0 90px rgba(34,197,94,0.45)",
            }}
          >
            Yes.
          </div>
        </div>
      </Phase>

      {/* C — the line */}
      <div style={{ position: "absolute", left: 96, top: 270 }}>
        <h1 style={display(150)}>
          <Rise at={6.55}>You should</Rise>
          <Rise at={6.7}>probably</Rise>
          <Rise at={6.85}>
            apply<span style={{ color: GREEN }}>.</span>
          </Rise>
        </h1>
      </div>
    </AbsoluteFill>
  );
};

/* ================================================================== */
/* 09 — APPLY                                                          */
/* ================================================================== */
export const S9End: React.FC = () => {
  const t = useT();
  const reveal = prog(t, 0.2, 1.8, OUT);
  const btn = useSpr(1.9, { damping: 20, stiffness: 120 });
  const hover = prog(t, 3.3, 3.55, OUT);
  const press = prog(t, 3.55, 3.7) * (1 - prog(t, 3.7, 3.95));
  const bx = IW / 2;
  return (
    <AbsoluteFill>
      <Robot
        from={11}
        x={0}
        y={70}
        scale={0.84 + prog(t, 0, 9, GLIDE) * 0.04}
        reveal={reveal}
        glow={reveal}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 150,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Rise at={0.35} dur={0.8}>
          <Pill dot={GREEN} size={22} pad="16px 32px">
            Applications are open
          </Pill>
        </Rise>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 505,
          textAlign: "center",
        }}
      >
        <h1 style={display(124)}>
          <Rise at={0.7}>Sales &amp; Outreach</Rise>
          <Rise at={0.84}>Internship</Rise>
        </h1>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 780,
          textAlign: "center",
          ...display(46, {
            fontWeight: 500,
            letterSpacing: "-0.03em",
            color: MUTED,
          }),
        }}
      >
        <Rise at={1.25}>
          at <span style={{ color: FG }}>PlotArmour Studio</span>
        </Rise>
      </div>
      <div
        style={{
          position: "absolute",
          left: bx - 280,
          top: 856,
          width: 560,
          height: 84,
          borderRadius: 999,
          background: hover > 0.5 ? "#0d0d0d" : FG,
          color: hover > 0.5 ? FG : "#050505",
          border: `1px solid ${hover > 0.5 ? FG : "transparent"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          fontFamily: font.display,
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: "-0.025em",
          opacity: btn,
          transform: `translateY(${(1 - btn) * 30}px) scale(${1 - press * 0.03})`,
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}
      >
        Apply now — link in bio
        <svg
          width={30}
          height={30}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 962,
          textAlign: "center",
          opacity: prog(t, 2.6, 3.2),
        }}
      >
        <Mono size={18} track={0.2}>
          studio.plotarmour.in/intern
        </Mono>
      </div>
      <Cursor
        keys={[
          [2.4, 1020, 1000],
          [3.3, bx + 120, 906],
        ]}
        clicks={[3.6]}
        show={2.4}
        hide={5.6}
      />
    </AbsoluteFill>
  );
};
