import React, { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/* ------------------------------------------------------------------ */
/* Keyframe helpers: build looping timelines in seconds               */
/* ------------------------------------------------------------------ */

type Point = [number, number | string];
type Ease = string | string[];
type Track = { value: number | string | (number | string)[]; transition: Record<string, unknown> };

const kf = (T: number, points: Point[]) => ({
  values: points.map((p) => p[1]),
  times: points.map((p) => p[0] / T),
});

/** Alternating ±amp inside each window (walking legs / body bob), 0 elsewhere. Window: [start, end, amp, step]. */
const swing = (T: number, windows: [number, number, number, number][]): Point[] => {
  const pts: Point[] = [[0, 0]];
  let i = 0;
  windows.forEach(([a, b, amp, step]) => {
    if (pts[pts.length - 1][0] < a) pts.push([a, 0]);
    for (let t = a + step; t < b - step / 2; t += step) pts.push([t, i++ % 2 ? -amp : amp]);
    pts.push([b, 0]);
  });
  pts.push([T, 0]);
  return pts;
};

/** Monotonic rotation inside each window (wheels), held elsewhere. Window: [start, end, degreesPerSecond]. */
const spin = (T: number, windows: [number, number, number][]): Point[] => {
  let angle = 0;
  const pts: Point[] = [[0, 0]];
  windows.forEach(([a, b, dps]) => {
    if (pts[pts.length - 1][0] < a) pts.push([a, angle]);
    angle += (b - a) * dps;
    pts.push([b, angle]);
  });
  pts.push([T, angle]);
  return pts;
};

/** Animate a property through a looping timeline, or hold a static value (off-screen / reduced motion). */
const track = (running: boolean, T: number, points: Point[], staticValue: number | string, ease: Ease = "linear"): Track => {
  if (!running) return { value: staticValue, transition: { duration: 0 } };
  const { values, times } = kf(T, points);
  return { value: values, transition: { duration: T, times, ease, repeat: Infinity } };
};

/** Build matching position + easing arrays from segments [time, value, easeIntoThisPoint]. */
const path = (segments: [number, string, string?][]) => ({
  points: segments.map(([t, v]) => [t, v] as Point),
  ease: segments.slice(1).map(([, , e]) => e ?? "linear"),
});

/* ------------------------------------------------------------------ */
/* Artwork                                                             */
/* ------------------------------------------------------------------ */

const svgOrigin = (x: string, y: string): React.CSSProperties => ({
  transformBox: "fill-box",
  transformOrigin: `${x} ${y}`,
});

const Wheel: React.FC<{ cx: number; cy: number; rotate: ReturnType<typeof track> }> = ({ cx, cy, rotate }) => (
  <g>
    <circle cx={cx} cy={cy} r={9} fill="#05070d" />
    <motion.g style={svgOrigin("50%", "50%")} animate={{ rotate: rotate.value }} transition={{ rotate: rotate.transition }}>
      <circle cx={cx} cy={cy} r={7} fill="#111827" stroke="#374151" strokeWidth={1} />
      <circle cx={cx} cy={cy} r={3.2} fill="#9ca3af" />
      <line x1={cx - 6} y1={cy} x2={cx + 6} y2={cy} stroke="#4b5563" strokeWidth={1.2} />
      <line x1={cx} y1={cy - 6} x2={cx} y2={cy + 6} stroke="#4b5563" strokeWidth={1.2} />
    </motion.g>
  </g>
);

/** Waste-collection truck ("kuppai vandi"), facing right. */
const GarbageTruck: React.FC<{ wheel: ReturnType<typeof track> }> = ({ wheel }) => (
  <svg viewBox="0 0 96 58" preserveAspectRatio="xMidYMax meet" className="w-full h-full overflow-visible" aria-hidden>
    {/* trash peeking out of the top */}
    <path d="M11 13 l4 -7 l4 7 z" fill="#a3a3a3" />
    <circle cx={27} cy={10} r={3.4} fill="#facc15" />
    <rect x={35} y={5.5} width={7} height={7} rx={1} fill="#60a5fa" transform="rotate(14 38.5 9)" />
    <circle cx={50} cy={9.5} r={3.6} fill="#f87171" />
    <path d="M55 13 q3 -8 7 -2 z" fill="#86efac" />
    {/* container */}
    <rect x={6} y={12} width={58} height={31} rx={4} fill="#15803d" />
    <rect x={6} y={12} width={58} height={5} rx={2} fill="#166534" />
    {[20, 34, 48].map((x) => (
      <line key={x} x1={x} y1={19} x2={x} y2={41} stroke="#166534" strokeWidth={2} />
    ))}
    <text x={35} y={36} textAnchor="middle" fontSize={15} fill="#dcfce7" fontFamily="sans-serif">
      ♻︎
    </text>
    {/* cab */}
    <path d="M66 18 h14 q4 0 6 4 l6 10 v12 h-26 z" fill="#22c55e" />
    <path d="M70 21.5 h9 q2 0 3 2 l4.5 8 h-16.5 z" fill="#bae6fd" />
    <rect x={71} y={35} width={5} height={1.5} rx={0.75} fill="#14532d" />
    <rect x={89} y={35} width={3} height={3.5} rx={1} fill="#fde047" />
    {/* chassis */}
    <rect x={4} y={42} width={89} height={5} rx={2} fill="#1f2937" />
    <Wheel cx={22} cy={49} rotate={wheel} />
    <Wheel cx={76} cy={49} rotate={wheel} />
  </svg>
);

/** Alloy wheel with tyre, rim and spokes (spins while driving). */
const AlloyWheel: React.FC<{ cx: number; cy: number; rotate: ReturnType<typeof track> }> = ({ cx, cy, rotate }) => (
  <g>
    <circle cx={cx} cy={cy} r={9.2} fill="#0a0a0c" />
    <circle cx={cx} cy={cy} r={8.4} fill="none" stroke="#1f2937" strokeWidth={0.8} />
    <motion.g style={svgOrigin("50%", "50%")} animate={{ rotate: rotate.value }} transition={{ rotate: rotate.transition }}>
      <circle cx={cx} cy={cy} r={6} fill="url(#rim)" />
      {[0, 72, 144, 216, 288].map((deg) => (
        <rect
          key={deg}
          x={cx - 0.9}
          y={cy - 5.6}
          width={1.8}
          height={5}
          rx={0.9}
          fill="#64748b"
          transform={`rotate(${deg} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy} r={1.6} fill="#334155" />
      <circle cx={cx} cy={cy} r={0.6} fill="#e2e8f0" />
    </motion.g>
  </g>
);

/** Realistic sedan, facing right (long bonnet at the front/right, short boot at the back/left). */
const Car: React.FC<{ wheel: ReturnType<typeof track> }> = ({ wheel }) => (
  <svg viewBox="0 0 120 50" preserveAspectRatio="xMidYMax meet" className="w-full h-full overflow-visible" aria-hidden>
    <defs>
      <linearGradient id="carPaint" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#60a5fa" />
        <stop offset="0.45" stopColor="#2563eb" />
        <stop offset="1" stopColor="#1e3a8a" />
      </linearGradient>
      <linearGradient id="carGlass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#1e293b" />
        <stop offset="1" stopColor="#0f172a" />
      </linearGradient>
      <radialGradient id="rim" cx="0.4" cy="0.35" r="0.8">
        <stop offset="0" stopColor="#f1f5f9" />
        <stop offset="1" stopColor="#94a3b8" />
      </radialGradient>
      <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fef9c3" stopOpacity="0.55" />
        <stop offset="1" stopColor="#fef9c3" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* headlight beam on the road ahead */}
    <path d="M114 29 L140 24 L140 40 Z" fill="url(#beam)" />

    {/* body with wheel arches cut out */}
    <path
      d="M7 40 L5.5 31 Q5 26.5 10 25.6 L25 23.4 L39 12.6 Q42.5 10.2 47 10.2 L71 10.2 Q76.5 10.2 80 13 L91.5 22.4 L108 25 Q115.5 26.4 116 31.5 L116.2 37 Q116.2 40 113 40 L103 40 A11 11 0 0 0 81 40 L39 40 A11 11 0 0 0 17 40 Z"
      fill="url(#carPaint)"
    />
    {/* shoulder highlight + lower sill shadow */}
    <path d="M10 27.4 Q60 25.4 112 28.4" stroke="#bfdbfe" strokeWidth={0.8} opacity={0.6} fill="none" />
    <path d="M39 38.2 L81 38.2" stroke="#172554" strokeWidth={2.4} strokeLinecap="round" />

    {/* glasshouse */}
    <path d="M27.5 23.2 L40.8 13.6 Q43 12.2 47 12.2 L59.5 12.2 L59.5 23.2 Z" fill="url(#carGlass)" />
    <path d="M62 12.2 L71 12.2 Q75.4 12.2 78.2 14.4 L88.4 23.2 L62 23.2 Z" fill="url(#carGlass)" />
    <path d="M45 13 L41 22.6 M68 13 L64.5 22.6" stroke="#94a3b8" strokeWidth={1.4} opacity={0.35} />

    {/* door seams, handles, mirror */}
    <path d="M60.8 12.4 L60.8 38 M40 23.4 L38.6 38 M88.8 23.6 L87.2 36" stroke="#1e3a8a" strokeWidth={0.6} fill="none" />
    <rect x={49} y={26.4} width={4.6} height={1.2} rx={0.6} fill="#dbeafe" opacity={0.8} />
    <rect x={72} y={26.4} width={4.6} height={1.2} rx={0.6} fill="#dbeafe" opacity={0.8} />
    <path d="M85.5 20.8 L90 20.6 Q91.4 20.6 91.4 22 L91.4 23.4 L86 23.4 Z" fill="#1d4ed8" />

    {/* lights + bumpers */}
    <path d="M107 26.6 L113.6 27.8 Q115.6 28.4 115.8 30.4 L108.4 29.6 Z" fill="#fef08a" />
    <path d="M5.6 27.4 L10.4 26.6 L10.4 30.4 L5.8 30.8 Z" fill="#ef4444" />
    <path d="M104 35.6 L116 35.6" stroke="#0f172a" strokeWidth={1.6} strokeLinecap="round" />
    <path d="M6 35.4 L15 35.4" stroke="#0f172a" strokeWidth={1.4} strokeLinecap="round" />

    <AlloyWheel cx={28} cy={40} rotate={wheel} />
    <AlloyWheel cx={92} cy={40} rotate={wheel} />
  </svg>
);

/* People: shared head + legs, outfit-specific torso. viewBox 40x72, feet at the bottom. */

const SKIN = "#8d5524";

const Head: React.FC = () => (
  <g>
    <rect x={17.5} y={15} width={5} height={5} fill={SKIN} />
    <circle cx={20} cy={10} r={7} fill={SKIN} />
    <path d="M13 9.5 Q12.5 2 20 2 Q27.5 2 27 8.5 Q24 5.5 20 6 Q16 6.5 13 9.5 Z" fill="#1f1308" />
    <path d="M14 12 Q20 19.5 26 12 Q24.5 16.5 20 17 Q15.5 16.5 14 12 Z" fill="#2b1a0e" opacity={0.75} />
    <circle cx={23} cy={10} r={0.9} fill="#111" />
  </g>
);

const Legs: React.FC<{ swing: ReturnType<typeof track>; color: string; shoe: string; gear?: boolean }> = ({ swing: s, color, shoe, gear }) => {
  const back = { value: Array.isArray(s.value) ? s.value.map((v) => -Number(v)) : s.value, transition: s.transition };
  const leg = (x: number, dim: boolean) => (
    <>
      <rect x={x} y={44} width={5} height={24} rx={2} fill={color} opacity={dim ? 0.8 : 1} />
      {gear && (
        <>
          {/* knee pad */}
          <rect x={x - 0.5} y={53} width={6} height={4.6} rx={1.6} fill="#1f2937" stroke="#374151" strokeWidth={0.4} />
          {/* tall laced boot */}
          <rect x={x - 0.3} y={61} width={5.6} height={7} rx={1} fill={shoe} />
          <path d={`M${x + 0.8} 63 h3.4 M${x + 0.8} 65 h3.4`} stroke="#374151" strokeWidth={0.4} />
        </>
      )}
      <rect x={x - 0.5} y={66} width={8.5} height={4} rx={2} fill={shoe} />
    </>
  );
  return (
    <g>
      <motion.g style={svgOrigin("50%", "0%")} animate={{ rotate: back.value }} transition={{ rotate: back.transition }}>
        {leg(15.5, true)}
      </motion.g>
      <motion.g style={svgOrigin("50%", "0%")} animate={{ rotate: s.value }} transition={{ rotate: s.transition }}>
        {leg(19.5, false)}
      </motion.g>
    </g>
  );
};

/** B.Sc Optometry: white clinical coat, glasses, handheld ophthalmoscope. */
const Optometrist: React.FC = () => (
  <g>
    <path d="M12 23 Q20 18.5 28 23 L30.5 51 L9.5 51 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth={0.8} />
    <path d="M17 20.5 L20 28 L23 20.5 Z" fill="#93c5fd" />
    <line x1={20} y1={28} x2={20} y2={50} stroke="#cbd5e1" strokeWidth={0.8} />
    <ellipse cx={15} cy={33} rx={2.4} ry={1.4} fill="none" stroke="#0ea5e9" strokeWidth={0.8} />
    <circle cx={15} cy={33} r={0.7} fill="#0ea5e9" />
    {/* arm + ophthalmoscope */}
    <path d="M26 24 Q31 30 31 37" stroke="#e2e8f0" strokeWidth={4.5} strokeLinecap="round" fill="none" />
    <circle cx={31} cy={38.5} r={2} fill={SKIN} />
    <rect x={30} y={32} width={3} height={6} rx={1} fill="#111827" />
    <circle cx={31.5} cy={31.5} r={1.8} fill="#334155" />
    <Head />
    {/* glasses */}
    <circle cx={23.2} cy={10} r={2.4} fill="none" stroke="#e5e7eb" strokeWidth={0.9} />
    <line x1={20.8} y1={10} x2={15} y2={9} stroke="#e5e7eb" strokeWidth={0.8} />
  </g>
);

/** MBA: navy suit, tie, briefcase. */
const SuitedManager: React.FC = () => (
  <g>
    <path d="M12 23 Q20 18.5 28 23 L29.5 46 L10.5 46 Z" fill="#1e3a8a" />
    <path d="M16.5 20.5 L20 31 L23.5 20.5 Z" fill="#f8fafc" />
    <path d="M19.2 22 L20.8 22 L21.6 30.5 L20 33 L18.4 30.5 Z" fill="#dc2626" />
    <path d="M16.5 20.5 L20 31 M23.5 20.5 L20 31" stroke="#172554" strokeWidth={1} />
    <circle cx={20} cy={37} r={0.6} fill="#93c5fd" />
    <circle cx={20} cy={41} r={0.6} fill="#93c5fd" />
    {/* arm + briefcase */}
    <path d="M26.5 24 Q29 32 28.5 39" stroke="#1e3a8a" strokeWidth={4.5} strokeLinecap="round" fill="none" />
    <circle cx={28.5} cy={40.5} r={1.9} fill={SKIN} />
    <path d="M26.5 42.5 v-1.6 q0 -1 1 -1 h3 q1 0 1 1 v1.6" stroke="#78350f" strokeWidth={1} fill="none" />
    <rect x={24} y={42.5} width={10.5} height={8} rx={1.4} fill="#92400e" />
    <rect x={24} y={45.6} width={10.5} height={1} fill="#78350f" />
    <Head />
  </g>
);

/** MCA: hoodie, headset, open laptop with code on screen. */
const Developer: React.FC<{ glow: ReturnType<typeof track> }> = ({ glow }) => (
  <g>
    <path d="M12.5 23 Q20 18.5 27.5 23 L29 46 L11 46 Z" fill="#6d28d9" />
    <path d="M14 21 Q20 26 26 21" stroke="#5b21b6" strokeWidth={2} fill="none" />
    <line x1={18} y1={24} x2={17.5} y2={30} stroke="#ddd6fe" strokeWidth={0.7} />
    <line x1={22} y1={24} x2={22.5} y2={30} stroke="#ddd6fe" strokeWidth={0.7} />
    {/* arms under the laptop */}
    <path d="M13.5 25 Q11 33 17 36" stroke="#6d28d9" strokeWidth={4.2} strokeLinecap="round" fill="none" />
    <path d="M26.5 25 Q30 32 30 36" stroke="#6d28d9" strokeWidth={4.2} strokeLinecap="round" fill="none" />
    {/* laptop */}
    <path d="M15 36 L18.5 24 L36 24 L33.5 36 Z" fill="#0f172a" stroke="#64748b" strokeWidth={0.8} />
    <motion.g animate={{ opacity: glow.value }} transition={{ opacity: glow.transition }}>
      <rect x={20} y={27} width={8} height={1.2} rx={0.6} fill="#34d399" transform="skewX(-16)" />
      <rect x={22} y={29.6} width={10} height={1.2} rx={0.6} fill="#60a5fa" transform="skewX(-16)" />
      <rect x={21} y={32.2} width={6} height={1.2} rx={0.6} fill="#f472b6" transform="skewX(-16)" />
    </motion.g>
    <rect x={13.5} y={36} width={22} height={2.4} rx={1.2} fill="#cbd5e1" />
    <circle cx={17} cy={37} r={1.8} fill={SKIN} />
    <circle cx={31} cy={37} r={1.8} fill={SKIN} />
    <Head />
    {/* headset */}
    <path d="M13.2 9 Q13.5 1 20 1 Q26.5 1 26.8 9" stroke="#e5e7eb" strokeWidth={1.4} fill="none" />
    <rect x={11.6} y={8} width={3} height={5} rx={1.4} fill="#e5e7eb" />
  </g>
);

/** Green line that fills the road behind the traveller, in sync with its position. */
/** Convert a "%"-position track into a 0..1+ scale track (for scaleX-based fills). */
const asScale = (t: Track): Track => {
  const f = (v: number | string) => (typeof v === "string" ? parseFloat(v) / 100 : v);
  return { value: Array.isArray(t.value) ? t.value.map(f) : f(t.value), transition: t.transition };
};

const Trail: React.FC<{ width: Track; opacity: Track }> = ({ width, opacity }) => {
  const scale = asScale(width);
  return (
    <motion.div
      className="absolute left-0 right-0 -bottom-[1.5px] h-[3px] origin-left rounded-full bg-gradient-to-r from-emerald-500/40 via-emerald-400 to-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.7)] will-change-transform"
      animate={{ scaleX: scale.value, opacity: opacity.value }}
      transition={{ scaleX: scale.transition, opacity: opacity.transition }}
      aria-hidden
    />
  );
};

/**
 * Moves its child along the track using only transforms (GPU-composited, no layout per frame):
 * a full-track-width layer is translated by x% of its own width, i.e. x% of the track.
 */
const Mover: React.FC<{ x: Track; className: string; children: React.ReactNode }> = ({ x, className, children }) => (
  <motion.div className="absolute inset-0 pointer-events-none will-change-transform" animate={{ x: x.value }} transition={{ x: x.transition }}>
    <div className={`absolute left-0 -translate-x-1/2 ${className}`}>{children}</div>
  </motion.div>
);

/**
 * Portal masking. A Region shows only the slice of the track between `from`% and `to`%,
 * but its children are positioned against the FULL track width. Put "before" things in the
 * region left of a portal and "after" things in the region right of it, give them the same
 * position keyframes, and they appear to enter the portal on one side and exit the other.
 */
const Region: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const span = to - from;
  return (
    <div className="absolute top-0 -bottom-2 overflow-hidden" style={{ left: `${from}%`, width: `${span}%` }}>
      <div className="absolute top-0 bottom-2" style={{ left: `${(-from / span) * 100}%`, width: `${(100 / span) * 100}%` }}>
        {children}
      </div>
    </div>
  );
};

const useRunning = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  return { ref, running: inView && !reduce };
};

const forever = (running: boolean, values: (number | string)[], duration: number, ease = "linear") =>
  running ? { value: values, transition: { duration, ease, repeat: Infinity } } : { value: values[0], transition: { duration: 0 } };

/* ------------------------------------------------------------------ */
/* Original magic + time-agency characters                            */
/* ------------------------------------------------------------------ */

/** Spell sigil: concentric rings + rotated squares, spinning (original geometric design). */
const Sigil: React.FC<{ cx: number; cy: number; r: number; spin: Track; reverse?: boolean }> = ({ cx, cy, r, spin, reverse }) => (
  <motion.g
    style={svgOrigin("50%", "50%")}
    animate={{ rotate: Array.isArray(spin.value) && reverse ? spin.value.map((v) => -Number(v)) : spin.value }}
    transition={{ rotate: spin.transition }}
  >
    <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f97316" strokeWidth={2.6} opacity={0.25} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke="#fb923c" strokeWidth={0.9} strokeDasharray="1.4 0.9" />
    <circle cx={cx} cy={cy} r={r * 0.72} fill="none" stroke="#fbbf24" strokeWidth={0.6} />
    <rect x={cx - r * 0.5} y={cy - r * 0.5} width={r} height={r} fill="none" stroke="#fdba74" strokeWidth={0.5} />
    <rect x={cx - r * 0.5} y={cy - r * 0.5} width={r} height={r} fill="none" stroke="#fdba74" strokeWidth={0.5} transform={`rotate(45 ${cx} ${cy})`} />
    <circle cx={cx} cy={cy} r={r * 0.18} fill="#fde68a" />
  </motion.g>
);

/** Sorcerer (original design): shaded cape with folds, high collar, glowing eyes, both hands casting sigils. */
const Sorcerer: React.FC<{ running: boolean }> = ({ running }) => {
  const spin = forever(running, [0, 360], 2.2);
  const capeWave = forever(running, [0, -6, 0, 4, 0], 2.6, "easeInOut");
  return (
    <svg viewBox="0 0 64 92" className="w-full h-full overflow-visible">
      <defs>
        <linearGradient id="capeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ef4444" />
          <stop offset="0.5" stopColor="#b91c1c" />
          <stop offset="1" stopColor="#5f0f0f" />
        </linearGradient>
        <linearGradient id="robeGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0f0d2e" />
          <stop offset="0.5" stopColor="#272363" />
          <stop offset="1" stopColor="#0f0d2e" />
        </linearGradient>
        <radialGradient id="skinGrad" cx="0.6" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#c99063" />
          <stop offset="1" stopColor="#8a5a38" />
        </radialGradient>
      </defs>
      <ellipse cx={30} cy={89} rx={15} ry={2.8} fill="#f97316" opacity={0.3} />
      {/* flowing cape with folds */}
      <motion.g style={svgOrigin("50%", "0%")} animate={{ skewX: capeWave.value }} transition={{ skewX: capeWave.transition }}>
        <path d="M20 22 Q2 42 5 87 Q14 82 21 86 Q30 81 39 86 Q47 82 55 87 Q58 42 40 22 Z" fill="url(#capeGrad)" />
        <path d="M14 40 Q11 62 13 84 M22 36 Q20 60 21 85 M38 36 Q40 60 39 85 M46 40 Q49 62 47 84" stroke="#7f1d1d" strokeWidth={0.9} opacity={0.8} fill="none" />
        <path d="M5 87 Q14 82 21 86 Q30 81 39 86 Q47 82 55 87" stroke="#f59e0b" strokeWidth={0.9} fill="none" opacity={0.8} />
      </motion.g>
      {/* robe */}
      <path d="M21 24 Q30 19 39 24 L42 80 Q30 84 18 80 Z" fill="url(#robeGrad)" />
      <path d="M24 26 L30 40 L36 26" stroke="#f59e0b" strokeWidth={1} fill="none" />
      <path d="M26 50 L25 80 M34 50 L35 80" stroke="#3730a3" strokeWidth={0.7} opacity={0.8} />
      <rect x={21.5} y={46} width={17} height={3.2} rx={1.2} fill="#b45309" />
      <rect x={28.4} y={45.6} width={3.2} height={4} rx={0.6} fill="#fbbf24" />
      <path d="M18 80 Q30 84 42 80" stroke="#f59e0b" strokeWidth={1.2} fill="none" />
      {/* high flared collar */}
      <path d="M19 25 Q13 14 17 5 Q22 15 25.5 22 Z" fill="#dc2626" stroke="#f59e0b" strokeWidth={0.6} />
      <path d="M41 25 Q47 14 43 5 Q38 15 34.5 22 Z" fill="#991b1b" stroke="#f59e0b" strokeWidth={0.6} />
      {/* amulet */}
      <circle cx={30} cy={29} r={3.4} fill="#78350f" stroke="#fbbf24" strokeWidth={0.8} />
      <circle cx={30} cy={29} r={3} fill="#fbbf24" opacity={0.3} />
      <circle cx={30} cy={29} r={1.6} fill="#fde68a" />
      {/* head */}
      <rect x={27.5} y={18} width={5} height={5} fill="#8a5a38" />
      <ellipse cx={30} cy={12.5} rx={6.5} ry={7.5} fill="url(#skinGrad)" />
      <path d="M23.4 11 Q22.6 3 30 2.8 Q37.4 3 36.6 11 Q35 6.4 30 6.8 Q25 6.4 23.4 11 Z" fill="#160b28" />
      <ellipse cx={30.2} cy={12} rx={5.2} ry={1.8} fill="#a855f7" opacity={0.35} />
      <ellipse cx={32.6} cy={12} rx={1.5} ry={0.8} fill="#f3e8ff" />
      <ellipse cx={27.6} cy={12} rx={1.2} ry={0.7} fill="#f3e8ff" />
      <path d="M31 16.8 Q32.5 17.5 34 16.8" stroke="#5b3a24" strokeWidth={0.6} fill="none" />
      {/* arms raised, both hands casting */}
      <path d="M38 28 Q47 25 52 18" stroke="#272363" strokeWidth={4.8} strokeLinecap="round" fill="none" />
      <path d="M22 28 Q16 22 17 14" stroke="#272363" strokeWidth={4.8} strokeLinecap="round" fill="none" />
      <circle cx={52.5} cy={17} r={2} fill="#a87048" />
      <circle cx={17} cy={13} r={2} fill="#a87048" />
      <Sigil cx={56} cy={14} r={8} spin={spin} />
      <Sigil cx={14} cy={9} r={5.5} spin={spin} reverse />
    </svg>
  );
};

/**
 * Spark-ring portal rendered as a real particle system on <canvas>:
 * a white-hot spinning ring shedding hundreds of sparks that fly off tangentially and fall with gravity.
 * Drawn slightly side-on (tall ellipse) because vehicles drive into it from the side.
 */
const PORTAL_W = 220;
const PORTAL_H = 200;

const SparkPortal: React.FC<{ running: boolean; T: number; openFrom: number; openTo: number; closeFrom: number; closeTo: number }> = ({
  running,
  T,
  openFrom,
  openTo,
  closeFrom,
  closeTo,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = PORTAL_W * dpr;
    canvas.height = PORTAL_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, PORTAL_W, PORTAL_H);
    if (!running) return;

    const cx = PORTAL_W / 2;
    const cy = 98;
    const RX = 24;
    const RY = 52;
    type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number };
    const sparks: Spark[] = [];
    const start = performance.now();
    let spinAngle = 0;
    let raf = 0;

    const amount = (t: number) => {
      if (t < openFrom || t > closeTo) return 0;
      if (t < openTo) {
        const k = (t - openFrom) / (openTo - openFrom);
        const c = 1.7;
        return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); // ease-out-back
      }
      if (t < closeFrom) return 1;
      const k = (t - closeFrom) / (closeTo - closeFrom);
      return 1 - k * k;
    };

    const frame = (now: number) => {
      const t = ((now - start) / 1000) % T;
      const o = Math.max(0, amount(t));
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, PORTAL_W, PORTAL_H);
      spinAngle += 0.11;
      const rx = RX * o;
      const ry = RY * o;

      if (o > 0.02) {
        ctx.globalCompositeOperation = "lighter";
        // faint warm haze inside the ring
        const haze = ctx.createRadialGradient(cx, cy, 0, cx, cy, ry);
        haze.addColorStop(0, "rgba(255,150,60,0.06)");
        haze.addColorStop(0.85, "rgba(255,120,30,0.10)");
        haze.addColorStop(1, "rgba(255,120,30,0)");
        ctx.fillStyle = haze;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();

        // layered glowing ring: wide orange bloom → hot core → white-hot centre line
        // (bloom faked with wide low-alpha strokes; shadowBlur is too slow to run every frame)
        const layers: [number, string][] = [
          [18, "rgba(255,90,10,0.08)"],
          [11, "rgba(255,110,20,0.16)"],
          [6, "rgba(255,140,40,0.45)"],
          [3.2, "rgba(255,180,70,0.9)"],
          [1.4, "rgba(255,248,220,1)"],
        ];
        layers.forEach(([w, color]) => {
          ctx.lineWidth = w;
          ctx.strokeStyle = color;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
        });
        // brighter spinning streaks so the ring visibly rotates
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = "rgba(255,252,235,0.95)";
        for (let k = 0; k < 3; k++) {
          const a0 = spinAngle + k * 2.09;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, a0, a0 + 0.8);
          ctx.stroke();
        }

        // emit sparks tangentially, in the spin direction, with a little outward kick
        const emit = Math.floor(16 * Math.min(o, 1));
        for (let i = 0; i < emit; i++) {
          const th = Math.random() * Math.PI * 2;
          const px = cx + rx * Math.cos(th);
          const py = cy + ry * Math.sin(th);
          let tx = -rx * Math.sin(th);
          let ty = ry * Math.cos(th);
          const tl = Math.hypot(tx, ty) || 1;
          tx /= tl;
          ty /= tl;
          const nx = Math.cos(th);
          const ny = Math.sin(th) * 0.5;
          const speed = 1.6 + Math.random() * 3.4;
          const kick = Math.random() * 1.4;
          const max = 22 + Math.random() * 38;
          sparks.push({ x: px, y: py, vx: tx * speed + nx * kick, vy: ty * speed + ny * kick, life: max, max });
        }
      }

      // advance + draw sparks as short motion-blurred streaks
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        const x0 = sp.x;
        const y0 = sp.y;
        sp.vy += 0.075;
        sp.vx *= 0.986;
        sp.vy *= 0.986;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= 1;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const a = sp.life / sp.max;
        ctx.strokeStyle = `rgba(255,${Math.round(120 + 120 * a)},${Math.round(70 * a)},${Math.min(1, a * 1.2)})`;
        ctx.lineWidth = 0.7 + a * 0.9;
        ctx.beginPath();
        ctx.moveTo(x0 - sp.vx * 0.8, y0 - sp.vy * 0.8);
        ctx.lineTo(sp.x, sp.y);
        ctx.stroke();
      }
      if (sparks.length > 520) sparks.splice(0, sparks.length - 520);

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [running, T, openFrom, openTo, closeFrom, closeTo]);

  // ellipse bottom sits ~4px below the road line
  return (
    <canvas
      ref={canvasRef}
      className="absolute z-30 pointer-events-none"
      style={{ width: PORTAL_W, height: PORTAL_H, left: -PORTAL_W / 2, bottom: -(PORTAL_H - 98 - 52) - 4 }}
      aria-hidden
    />
  );
};

/** Time door (original design): a 3D slab of glowing amber frosted glass with a ribbed lower panel. */
/**
 * Door width (scaleX) and the bright seam of light (scaleY) are both independent transforms, which
 * Framer drives on the same JS clock as the walkers' x-movement, so the door can never close early
 * relative to the people walking through it.
 */
const TimeDoor: React.FC<{ at: string; width: Track; seam: Track }> = ({ at, width, seam }) => (
  <div className="absolute bottom-[-6px] w-[54px] h-[124px] -ml-[25px] z-30 pointer-events-none" style={{ left: at }}>
    {/* line of light the door unfolds from and collapses back into */}
    <motion.div
      className="absolute left-[46%] -top-3 -bottom-2 w-[3px] -ml-[1.5px] rounded-full bg-amber-100 shadow-[0_0_14px_4px_rgba(251,191,36,0.85)] origin-bottom will-change-transform"
      animate={{ scaleY: seam.value }}
      transition={{ scaleY: seam.transition }}
    />
    <motion.div
      className="absolute inset-0 origin-[46%_50%] will-change-transform"
      animate={{ scaleX: width.value }}
      transition={{ scaleX: width.transition }}
    >
    <div className="absolute left-[8%] right-[4%] top-[6%] bottom-[2%] rounded-sm shadow-[0_0_22px_6px_rgba(245,190,60,0.45)]" />
    <svg viewBox="0 0 54 124" className="relative w-full h-full overflow-visible">
      <defs>
        <linearGradient id="doorGlass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7d6f35" stopOpacity="0.92" />
          <stop offset="0.45" stopColor="#6f6a36" stopOpacity="0.88" />
          <stop offset="0.75" stopColor="#b7ad62" stopOpacity="0.9" />
          <stop offset="1" stopColor="#e4d692" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="doorEdge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8c8a3e" />
          <stop offset="1" stopColor="#4f4a22" />
        </linearGradient>
        <pattern id="doorRibs" width="1.6" height="4" patternUnits="userSpaceOnUse">
          <rect width="0.55" height="4" fill="#fff6d0" opacity="0.22" />
        </pattern>
        <linearGradient id="doorSheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff3c4" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* side thickness */}
      <polygon points="44,6 52,10 52,114 44,116" fill="url(#doorEdge)" stroke="#fff8e1" strokeWidth={0.8} />
      {/* front glass */}
      <polygon points="4,16 44,6 44,116 4,122" fill="url(#doorGlass)" stroke="#fff8e1" strokeWidth={0.8} />
      {/* inner frame + soft reflected room */}
      <polygon points="8.5,19 41,10.5 41,113 8.5,118" fill="none" stroke="#fbbf24" strokeWidth={0.5} opacity={0.75} />
      <polygon points="16,44 41,37 41,82 16,86" fill="#d8cf8c" opacity={0.28} />
      {/* ribbed lower panel with light pooling */}
      <polygon points="8.5,84 41,79 41,113 8.5,118" fill="url(#doorRibs)" />
      <ellipse cx={26} cy={102} rx={15} ry={6} fill="#fff1b8" opacity={0.35} />
      <polygon points="4,16 12,14 12,121 4,122" fill="url(#doorSheen)" />
      {/* light spilling on the floor */}
      <ellipse cx={26} cy={123} rx={30} ry={3.5} fill="#fcd34d" opacity={0.3} />
    </svg>
    </motion.div>
  </div>
);

const AGENT_SKIN = "#c68a5a";

/** Time agent (original design): black tactical armour, helmet with chin strap, baton over the shoulder. */
const AgentBody: React.FC = () => (
  <g>
    {/* jacket + chest armour */}
    <path d="M12 23 Q20 18.5 28 23 L29.6 47 L10.4 47 Z" fill="#111827" />
    <defs>
      <linearGradient id="armourGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4b5563" />
        <stop offset="0.45" stopColor="#1f2937" />
        <stop offset="1" stopColor="#0b0f19" />
      </linearGradient>
    </defs>
    <path d="M13.6 24.6 Q20 21.8 26.4 24.6 L26 37.5 Q20 40 14 37.5 Z" fill="url(#armourGrad)" stroke="#4b5563" strokeWidth={0.5} />
    <path d="M14.6 25.6 Q17 24.2 19 24" stroke="#9ca3af" strokeWidth={0.6} opacity={0.6} fill="none" />
    <path d="M15 27 Q20 25 25 27" stroke="#4b5563" strokeWidth={0.5} fill="none" />
    <path d="M17 32 L23 32" stroke="#0b0f19" strokeWidth={0.7} />
    <ellipse cx={12.4} cy={25.2} rx={3} ry={2.5} fill="#1f2937" stroke="#374151" strokeWidth={0.4} />
    <ellipse cx={27.6} cy={25.2} rx={3} ry={2.5} fill="#1f2937" stroke="#374151" strokeWidth={0.4} />
    {/* utility belt */}
    <rect x={10.6} y={40} width={18.8} height={3.2} rx={0.8} fill="#0b0f19" />
    <rect x={12} y={39.4} width={3} height={4.2} rx={0.6} fill="#1f2937" />
    <rect x={24.8} y={39.4} width={3} height={4.2} rx={0.6} fill="#1f2937" />
    <rect x={18.8} y={40.4} width={2.4} height={2.4} rx={0.4} fill="#9ca3af" />
    {/* arm bent, baton resting on the shoulder */}
    <line x1={25.4} y1={33.5} x2={20.5} y2={4} stroke="#27272a" strokeWidth={2.2} strokeLinecap="round" />
    <line x1={25.4} y1={33.5} x2={24.6} y2={28.5} stroke="#52525b" strokeWidth={2.4} strokeLinecap="round" />
    <path d="M27.6 25.5 Q31 30 26 33" stroke="#111827" strokeWidth={4.2} strokeLinecap="round" fill="none" />
    <circle cx={25.6} cy={33} r={2} fill="#0b0f19" />
    {/* head + helmet */}
    <rect x={17.5} y={15} width={5} height={5} fill={AGENT_SKIN} />
    <circle cx={20} cy={11} r={6.6} fill={AGENT_SKIN} />
    <path d="M12.2 10.6 Q12 1.2 20 1.2 Q28 1.2 27.8 10.6 L29 11.8 L11 11.8 Z" fill="#111827" />
    <path d="M12.4 9 Q20 6.8 27.6 9" stroke="#374151" strokeWidth={0.6} fill="none" />
    <path d="M15 3.6 Q18 2.2 21 2.4" stroke="#6b7280" strokeWidth={0.8} opacity={0.7} fill="none" />
    <path d="M13.2 11.8 Q14.5 16.5 18 17.4" stroke="#0b0f19" strokeWidth={0.8} fill="none" />
    <circle cx={23.2} cy={12.6} r={0.85} fill="#111" />
    <path d="M21.6 15.6 L24 15.4" stroke="#7c4a2a" strokeWidth={0.5} />
  </g>
);

const Person: React.FC<{
  left: Track;
  legs: Track;
  bob?: Track;
  face?: Track;
  legColor: string;
  shoe: string;
  depth?: boolean; // stands in the back lane: smaller, darker, behind the walker
  children: React.ReactNode;
  gear?: boolean; // knee pads + tall boots
}> = ({ left, legs, bob, face, legColor, shoe, depth, gear, children }) => (
  <Mover x={left} className={`w-[58px] h-[104px] ${depth ? "bottom-[7px] scale-[0.84] origin-bottom brightness-75" : "bottom-0"}`}>
    <div className="absolute -bottom-1 left-[18%] right-[18%] h-2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.65),transparent_70%)]" />
    <motion.div
      className="absolute inset-0"
      animate={{ y: bob?.value ?? 0, scaleX: face?.value ?? 1 }}
      transition={{ y: bob?.transition ?? {}, scaleX: face?.transition ?? {} }}
    >
      <svg viewBox="0 0 40 72" className="w-full h-full overflow-visible">
        <Legs swing={legs} color={legColor} shoe={shoe} gear={gear} />
        {children}
      </svg>
    </motion.div>
  </Mover>
);

/* ------------------------------------------------------------------ */
/* Experience: a sorcerer floats in and opens a ring portal of sparks.*/
/* The waste truck drives into it (Recykal universe) and a car drives */
/* out of it into the SRM Tech (automotive) universe.                 */
/* ------------------------------------------------------------------ */

export const ExperienceTraveler: React.FC<{ className?: string }> = ({ className = "" }) => {
  const { ref, running } = useRunning();
  const T = 13;
  const P = 50; // portal position (% of the road)

  const route = path([
    [0, "4%"],
    [0.5, "4%"],
    [2.6, "38%", "easeIn"],
    [4.4, "62%", "linear"], // through the portal at speed
    [7.2, "84%", "easeOut"],
    [T, "84%"],
  ]);
  const left = track(running, T, route.points, "84%", route.ease);
  const trail = track(running, T, route.points, "84%", route.ease);
  const opacity = track(running, T, [[0, 0], [0.5, 1], [12.3, 1], [T, 0]], 1);
  const wheel = track(running, T, spin(T, [[0.5, 7.2, 820]]), 0);
  const bounce = track(running, T, swing(T, [[0.5, 7.2, 0.9, 0.18]]), 0);

  const mage = track(running, T, [[0, 0], [0.7, 0], [1.3, 1], [5.6, 1], [6.3, 0], [T, 0]], 0);
  const mageFloat = forever(running, [0, -5, 0], 2.2, "easeInOut");

  const vehicle = (kind: "truck" | "car") => (
    <Mover x={left} className="bottom-0 w-[124px] h-[70px]">
      <div className="absolute -bottom-1.5 left-[4%] right-[4%] h-3 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.65),transparent_70%)]" />
      <motion.div className="absolute inset-0" animate={{ y: bounce.value }} transition={{ y: bounce.transition }}>
        {kind === "truck" ? <GarbageTruck wheel={wheel} /> : <Car wheel={wheel} />}
      </motion.div>
    </Mover>
  );

  return (
    <div ref={ref} className={`pointer-events-none ${className}`} aria-hidden>
      <motion.div className="absolute inset-0" animate={{ opacity: opacity.value }} transition={{ opacity: opacity.transition }}>
        <Trail width={trail} opacity={opacity} />
        <Region from={-20} to={P}>{vehicle("truck")}</Region>
        <Region from={P} to={120}>{vehicle("car")}</Region>
      </motion.div>

      <div className="absolute inset-y-0" style={{ left: `${P}%` }}>
        <SparkPortal running={running} T={T} openFrom={1.5} openTo={2.6} closeFrom={5.0} closeTo={5.7} />
      </div>

      {/* sorcerer hovering above the road, just before the portal */}
      <motion.div
        className="absolute w-[76px] h-[108px] z-30"
        style={{ left: `${P - 10}%`, bottom: 62, x: "-50%" }}
        animate={{ opacity: mage.value, y: mageFloat.value }}
        transition={{ opacity: mage.transition, y: mageFloat.transition }}
      >
        <Sorcerer running={running} />
      </motion.div>
    </div>
  );
};

/** "Pruning": a bolt from the agent's baton hits the old timeline, which flashes amber and sheds sparks. */
const PruneFlash: React.FC<{ running: boolean; T: number; from: number; to: number; zapAt: number; at: [number, number] }> = ({
  running,
  T,
  from,
  to,
  zapAt,
  at: [a, b],
}) => {
  const flicker = track(running, T, [[0, 0], [a, 0], [a + 0.08, 1], [a + 0.16, 0.3], [a + 0.24, 1], [b - 0.15, 0.8], [b, 0], [T, 0]], 0);
  const bolt = track(running, T, [[0, 0], [a - 0.02, 0], [a, 1], [a + 0.1, 0.2], [a + 0.18, 1], [a + 0.32, 0], [T, 0]], 0);
  const sparks = Array.from({ length: 12 }, (_, i) => from + ((to - from) * (i + 0.5)) / 12);
  return (
    <>
      <motion.div
        className="absolute -bottom-[1.5px] h-[3px] rounded-full bg-gradient-to-r from-amber-500 via-orange-400 to-amber-300 shadow-[0_0_14px_3px_rgba(245,158,11,0.8)] z-20"
        style={{ left: `${from}%`, width: `${to - from}%` }}
        animate={{ opacity: flicker.value }}
        transition={{ opacity: flicker.transition }}
      />
      {sparks.map((x, i) => {
        const rise = track(running, T, [[0, 0], [a + 0.1, 0], [b + 0.3, -(10 + (i % 4) * 6)], [T, -(10 + (i % 4) * 6)]], 0, "easeOut");
        const fade = track(running, T, [[0, 0], [a + 0.1, 0], [a + 0.25, 1], [b + 0.3, 0], [T, 0]], 0);
        return (
          <motion.span
            key={i}
            className="absolute bottom-0 w-1 h-1 rounded-full bg-amber-300 shadow-[0_0_6px_2px_rgba(251,146,60,0.8)] z-20"
            style={{ left: `${x + (i % 2 ? 0.6 : -0.6)}%` }}
            animate={{ y: rise.value, opacity: fade.value }}
            transition={{ y: rise.transition, opacity: fade.transition }}
          />
        );
      })}
      <motion.svg
        viewBox="0 0 14 60"
        className="absolute bottom-0 w-[14px] h-[60px] -ml-[7px] z-30 overflow-visible"
        style={{ left: `${zapAt}%` }}
        animate={{ opacity: bolt.value }}
        transition={{ opacity: bolt.transition }}
      >
        <polyline points="9,0 4,18 10,24 3,42 9,47 6,60" fill="none" stroke="#f59e0b" strokeWidth={5} strokeLinejoin="round" opacity={0.35} />
        <polyline points="9,0 4,18 10,24 3,42 9,47 6,60" fill="none" stroke="#fde68a" strokeWidth={2} strokeLinejoin="round" />
      </motion.svg>
    </>
  );
};

/** One agent's choreography: step out of the door, hold, turn, walk back in. Positions in % of the track. */
const useAgent = (
  running: boolean,
  T: number,
  o: { door: number; outAt: [number, number]; stand: number; turnAt: number; inAt: [number, number]; exit: number },
) => {
  const route = path([
    // wait fully hidden behind the door plane (a figure is ~4% of the track wide)
    [0, `${o.door + 7}%`],
    [o.outAt[0], `${o.door + 7}%`],
    [o.outAt[1], `${o.stand}%`, "easeOut"],
    [o.inAt[0], `${o.stand}%`],
    [o.inAt[1], `${o.exit}%`, "linear"],
    [T, `${o.exit}%`],
  ]);
  return {
    left: track(running, T, route.points, `${o.exit}%`, route.ease),
    face: track(running, T, [[0, -1], [o.turnAt - 0.12, -1], [o.turnAt + 0.12, 1], [T, 1]], 1),
    legs: track(running, T, swing(T, [[o.outAt[0], o.outAt[1], 20, 0.28], [o.inAt[0], o.inAt[1], 20, 0.28]]), 0, "easeInOut"),
  };
};

/* ------------------------------------------------------------------ */
/* Education: at each stop a time door unfolds and an agent steps out,*/
/* meets him, and leads him through. He walks out the other side in  */
/* the next outfit: optometry coat → MBA suit → MCA hoodie + laptop,  */
/* then keeps strolling with the laptop.                               */
/* ------------------------------------------------------------------ */

export const EducationTraveler: React.FC<{ className?: string }> = ({ className = "" }) => {
  const { ref, running } = useRunning();
  const T = 17;

  const route = path([
    [0, "0%"],
    [0.8, "0%"],
    [4.2, "36%", "easeIn"],
    [4.9, "36%"], // agent meets him
    [7.0, "64%", "linear"], // through door 1
    [9.4, "88%", "linear"],
    [10.7, "88%"], // second agent
    [12.6, "112%", "linear"], // through door 2
    [16.2, "124%", "easeOut"], // strolls on with the laptop
    [T, "124%"],
  ]);
  const left = track(running, T, route.points, "108%", route.ease);
  const trail = track(running, T, route.points, "108%", route.ease);
  const opacity = track(running, T, [[0, 0], [0.4, 1], [16.2, 1], [T, 0]], 1);

  const walk: [number, number, number, number][] = [
    [0.8, 4.2, 22, 0.28],
    [4.9, 9.4, 22, 0.28],
    [10.7, 12.6, 22, 0.28],
    [12.6, 16.2, 12, 0.45],
  ];
  const legs = track(running, T, swing(T, walk), 0, "easeInOut");
  const bob = track(running, T, swing(T, walk.map(([a, b, amp, st]) => [a, b, amp / 18, st / 2] as [number, number, number, number])), 0);
  const glow = track(running, T, [[0, 0.6], [12.8, 0.6], [13.2, 1], [13.7, 0.5], [14.2, 1], [14.7, 0.55], [15.2, 1], [T, 1]], 1);

  // Door 1: last agent (pruner) is fully inside at 7.2s → hold until 7.9s, then close over ~0.9s.
  // Door 2: last agent is fully inside at 12.88s → hold until 13.6s, then close over ~0.9s.
  const doorWidth = (open: [number, number], close: [number, number]) =>
    track(running, T, [[0, 0], [open[0], 0], [open[1], 1], [close[0], 1], [close[1], 0], [T, 0]], 0, ["linear", "easeOut", "linear", "easeIn", "linear"]);
  const doorSeam = (open: [number, number], close: [number, number]) =>
    track(
      running,
      T,
      [[0, 0], [open[0] - 0.35, 0], [open[0], 1], [open[1], 1], [open[1] + 0.25, 0], [close[0], 0], [close[1] - 0.25, 1], [close[1] + 0.1, 1], [close[1] + 0.6, 0], [T, 0]],
      0,
      "easeInOut",
    );
  const door1 = doorWidth([2.1, 2.7], [7.9, 8.8]);
  const door1Seam = doorSeam([2.1, 2.7], [7.9, 8.8]);
  const door2 = doorWidth([8.5, 9.1], [13.6, 14.5]);
  const door2Seam = doorSeam([8.5, 9.1], [13.6, 14.5]);

  // Door 1 squad: a lead agent who walks him in, a guard and a pruner in the back lane.
  const lead1 = useAgent(running, T, { door: 50, outAt: [2.8, 3.8], stand: 42, turnAt: 4.6, inAt: [4.7, 6.0], exit: 58 });
  const guard1 = useAgent(running, T, { door: 50, outAt: [3.0, 3.8], stand: 45, turnAt: 6.3, inAt: [6.4, 7.0], exit: 57 });
  const prune1 = useAgent(running, T, { door: 50, outAt: [3.3, 3.9], stand: 47.5, turnAt: 6.8, inAt: [6.85, 7.2], exit: 56 });
  // Door 2 squad.
  const lead2 = useAgent(running, T, { door: 100, outAt: [9.2, 10.0], stand: 93, turnAt: 10.42, inAt: [10.5, 11.8], exit: 108 });
  const guard2 = useAgent(running, T, { door: 100, outAt: [9.4, 10.1], stand: 95.5, turnAt: 12.0, inAt: [12.1, 12.7], exit: 107 });
  const prune2 = useAgent(running, T, { door: 100, outAt: [9.6, 10.2], stand: 98, turnAt: 12.55, inAt: [12.6, 12.88], exit: 106 });

  const agent = (a: ReturnType<typeof useAgent>, depth = false) => (
    <Person left={a.left} legs={a.legs} face={a.face} legColor="#111827" shoe="#030712" depth={depth} gear>
      <AgentBody />
    </Person>
  );

  return (
    <div ref={ref} className={`pointer-events-none ${className}`} aria-hidden>
      <motion.div className="absolute inset-0" animate={{ opacity: opacity.value }} transition={{ opacity: opacity.transition }}>
        <Trail width={trail} opacity={opacity} />

        {/* Universe 1: optometry */}
        <Region from={-15} to={50}>
          {agent(guard1, true)}
          {agent(prune1, true)}
          {agent(lead1)}
          <Person left={left} legs={legs} bob={bob} legColor="#475569" shoe="#111827">
            <Optometrist />
          </Person>
        </Region>

        {/* Universe 2: MBA */}
        <Region from={50} to={100}>
          {agent(guard2, true)}
          {agent(prune2, true)}
          {agent(lead2)}
          <Person left={left} legs={legs} bob={bob} legColor="#1e3a8a" shoe="#0b0f19">
            <SuitedManager />
          </Person>
        </Region>

        {/* Pruning the timeline he just left */}
        <PruneFlash running={running} T={T} from={0} to={50} zapAt={47.5} at={[6.2, 6.8]} />
        <PruneFlash running={running} T={T} from={50} to={100} zapAt={98} at={[12.0, 12.55]} />

        {/* Universe 3: MCA */}
        <Region from={100} to={145}>
          <Person left={left} legs={legs} bob={bob} legColor="#1d4ed8" shoe="#f8fafc">
            <Developer glow={glow} />
          </Person>
        </Region>
      </motion.div>

      <TimeDoor at="50%" width={door1} seam={door1Seam} />
      <TimeDoor at="100%" width={door2} seam={door2Seam} />
    </div>
  );
};
