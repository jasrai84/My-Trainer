const { useState, useEffect, useMemo, useRef, useCallback } = React;

/* =========================================================================
   ICONS — small inline SVGs, standing in for lucide-react so this page
   has zero external UI dependencies. Same size/color props API.
   ======================================================================= */
function Icon({ size = 18, color = "currentColor", style, children }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      {children}
    </svg>
  );
}
const Flame = (p) => <Icon {...p}><path d="M12 2c1 4-4 5-4 9a4 4 0 0 0 8 0c0-2-1-3-1-3s1 1 1 3a6 6 0 1 1-9-5c0 0 1 3 2 3-1-3 1-5 3-7z" /></Icon>;
const TimerIcon = (p) => <Icon {...p}><circle cx="12" cy="13" r="8" /><path d="M12 9v4l3 2" /><path d="M9 1h6M12 1v3" /></Icon>;
const TrendingUp = (p) => <Icon {...p}><polyline points="3 17 9 11 13 15 21 6" /><polyline points="15 6 21 6 21 12" /></Icon>;
const ChevronRight = (p) => <Icon {...p}><polyline points="9 18 15 12 9 6" /></Icon>;
const ChevronLeft = (p) => <Icon {...p}><polyline points="15 18 9 12 15 6" /></Icon>;
const CheckCircle2 = (p) => <Icon {...p}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></Icon>;
const CalendarDays = (p) => <Icon {...p}><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></Icon>;
const Activity = (p) => <Icon {...p}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></Icon>;
const Settings = (p) => <Icon {...p}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></Icon>;
const Plus = (p) => <Icon {...p}><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></Icon>;
const Minus = (p) => <Icon {...p}><line x1="5" y1="12" x2="19" y2="12" /></Icon>;
const Play = (p) => <Icon {...p}><polygon points="5 3 19 12 5 21 5 3" /></Icon>;
const Pause = (p) => <Icon {...p}><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></Icon>;
const RotateCcw = (p) => <Icon {...p}><polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" /></Icon>;
const ClipboardList = (p) => <Icon {...p}><rect x="8" y="2" width="8" height="4" rx="1" /><path d="M9 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3" /><line x1="8" y1="11" x2="16" y2="11" /><line x1="8" y1="15" x2="16" y2="15" /></Icon>;
const Trash2 = (p) => <Icon {...p}><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6M14 11v6" /></Icon>;
const HelpCircle = (p) => <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5" /><line x1="12" y1="17" x2="12.01" y2="17" /></Icon>;

/* =========================================================================
   MINI LINE CHART — tiny dependency-free stand-in for recharts, just
   enough for the "main lifts over time" trend line.
   ======================================================================= */
function MiniLineChart({ data }) {
  const W = 560, H = 160, PAD = 28;
  if (!data || data.length < 2) return null;
  const series = [
    { key: "squat", color: "#FF5A1F" },
    { key: "swissBench", color: "#4FA3C7" },
    { key: "trapDeadlift", color: "#7FB069" },
    { key: "ohp", color: "#C79A4F" },
  ];
  const weeks = data.map((d) => d.week);
  const minW = Math.min(...weeks), maxW = Math.max(...weeks);
  const allVals = data.flatMap((d) => series.map((s) => d[s.key]).filter((v) => v != null));
  const minV = Math.min(...allVals), maxV = Math.max(...allVals);
  const x = (w) => PAD + ((w - minW) / Math.max(1, maxW - minW)) * (W - PAD * 2);
  const y = (v) => H - PAD - ((v - minV) / Math.max(1, maxV - minV || 1)) * (H - PAD * 2);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} style={{ display: "block" }}>
      {[0, 0.5, 1].map((t, i) => (
        <line key={i} x1={PAD} x2={W - PAD} y1={PAD + t * (H - PAD * 2)} y2={PAD + t * (H - PAD * 2)} stroke="#292D2F" strokeDasharray="3 3" />
      ))}
      {series.map((s) => {
        const pts = data.filter((d) => d[s.key] != null).map((d) => `${x(d.week)},${y(d[s.key])}`).join(" ");
        if (!pts) return null;
        return <polyline key={s.key} points={pts} fill="none" stroke={s.color} strokeWidth="2" />;
      })}
      <text x={PAD} y={H - 6} fill="#6B7275" fontSize="13" fontFamily="'JetBrains Mono', monospace">W{minW}</text>
      <text x={W - PAD} y={H - 6} textAnchor="end" fill="#6B7275" fontSize="13" fontFamily="'JetBrains Mono', monospace">W{maxW}</text>
    </svg>
  );
}

const RPE_SCALE = [
  { v: "10", d: "Max effort, could not have done another rep" },
  { v: "9", d: "Could maybe do 1 more rep" },
  { v: "8", d: "Could do 2 more reps" },
  { v: "7", d: "Could do 3 more reps" },
  { v: "≤6", d: "Comfortable, lots left in the tank" },
];

/* =========================================================================
   DESIGN TOKENS
   ======================================================================= */
const C = {
  bg: "#17191A", bgRaised: "#1F2224", bgCard: "#232628",
  line: "#33383B", lineFaint: "#292D2F",
  text: "#EDEBE6", textDim: "#9CA3A6", textFaint: "#6B7275",
  hazard: "#FF5A1F", hazardDim: "#7A3418",
  signal: "#4FA3C7", signalDim: "#274454",
  good: "#7FB069",
};
const FONT_DISPLAY = "'Oswald', sans-serif";
const FONT_BODY = "'Work Sans', sans-serif";
const FONT_MONO = "'JetBrains Mono', monospace";
const FONT_IMPORT_URL =
  "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Work+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap";

const APP_ICON = "icon-192.png";

const QUOTES = [
  "The rep you don't want to do is the one that changes you.",
  "Pace is a decision, not a feeling. Make it early.",
  "Strong enough to lift it. Built to carry it further.",
  "Nobody rises to race day. You sink to the floor you built in training.",
  "The carry doesn't care about your excuses. Grip it and go.",
  "Fat loss is a side effect of showing up angry at the bar.",
  "Six months from now you'll wish you started today. So start today.",
  "Hyrox isn't won at the finish line. It's won in week three, on the days you didn't want to go.",
  "Comfort is the enemy of the compromised. Choose the harder set.",
  "You're not tired. You're undertrained for who you're becoming.",
  "Every station is just a rep you've already done a thousand times.",
  "Discipline is choosing between what you want now and what you want most.",
  "The engine is built in silence — zone 2, ski erg, nobody watching.",
  "Log the number. Beat the number. Repeat, week after week.",
  "Slow is smooth on the heavy carry. Smooth is fast everywhere else.",
];
const TIPS = [
  "Shoulder flaring up? Drop the Swiss bar angle slightly and keep elbows tucked closer than a straight bar press.",
  "Trap bar deadlifts let you stay more upright — brace hard and drive through the whole foot, not just the heel.",
  "On heavy carries, shorter/faster steps beat long strides for keeping constant tension through the grip.",
  "Ski erg power comes from the hip hinge, not the arms. Snap the hips, let the arms follow.",
  "Carry work: grip fails before legs. Train grip endurance, not just max hold.",
  "45-minute weekday sessions: cut rest on accessories to 60-75s so conditioning doesn't get squeezed.",
  "Deload weeks aren't optional — they're where the adaptation from the last 3 weeks actually locks in.",
  "Fuel the long Saturday session like a mini race day: carbs 2-3h before, water + electrolytes throughout.",
];

const KB_WEIGHTS = [12, 16, 20, 25];
const DB_ADJ_RANGE = [2, 36];
function nearestFrom(list, target) { return list.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a)); }
function roundBar(w) { return Math.max(0, Math.round(w / 1.25) * 1.25); }
function roundAdjDb(w) { const [lo, hi] = DB_ADJ_RANGE; return Math.min(hi, Math.max(lo, Math.round(w))); }
function fmtKg(w) { if (w == null) return ""; return (Math.round(w * 100) / 100).toString().replace(/\.0+$/, "").replace(/(\.\d)0$/, "$1"); }
function wKey(week) { return `w${week}`; }

/* =========================================================================
   PROGRAM ENGINE
   ======================================================================= */
// Proportions of a full build, expressed as weeks out of a 26-week baseline.
// PHASES itself is rebuilt to fit whatever total length the program actually needs
// (see setProgramLength) — this template just holds the relative shape.
const PHASE_TEMPLATE = [
  { id: "foundation", name: "Foundation", weeks: 6, intensity: [0.62, 0.72], sets: 4, repsMain: "6-8", focus: "Strength base + aerobic engine" },
  { id: "build", name: "Hyrox Build", weeks: 8, intensity: [0.70, 0.78], sets: 4, repsMain: "5-6", focus: "Strength-endurance, station skill" },
  { id: "intensify", name: "Intensify", weeks: 6, intensity: [0.75, 0.85], sets: 5, repsMain: "3-5", focus: "Heavier strength, race-pace conditioning" },
  { id: "peak", name: "Peak", weeks: 4, intensity: [0.82, 0.90], sets: 5, repsMain: "2-4", focus: "Sharpen, low-volume/high-quality" },
  { id: "race", name: "Taper & Race", weeks: 2, intensity: [0.55, 0.65], sets: 2, repsMain: "3-5", focus: "Shakeout, freshness" },
];
const BASE_PROGRAM_WEEKS = PHASE_TEMPLATE.reduce((s, p) => s + p.weeks, 0); // 26

function buildPhasesForLength(totalWeeks) {
  const scale = totalWeeks / BASE_PROGRAM_WEEKS;
  let cursor = 1;
  return PHASE_TEMPLATE.map((p, i) => {
    const isLast = i === PHASE_TEMPLATE.length - 1;
    const weeksInPhase = isLast ? Math.max(1, totalWeeks - (cursor - 1)) : Math.max(1, Math.round(p.weeks * scale));
    const range = [cursor, cursor + weeksInPhase - 1];
    cursor += weeksInPhase;
    return { ...p, range };
  });
}

// Module-level, not React state — set once on load and again whenever the race day
// changes. Every function below just reads this like a constant.
let PHASES = buildPhasesForLength(BASE_PROGRAM_WEEKS);
let PROGRAM_WEEKS = BASE_PROGRAM_WEEKS;
function setProgramLength(totalWeeks) {
  PROGRAM_WEEKS = Math.max(8, Math.round(totalWeeks));
  PHASES = buildPhasesForLength(PROGRAM_WEEKS);
}

function getPhase(week) { return PHASES.find((p) => week >= p.range[0] && week <= p.range[1]) || PHASES[PHASES.length - 1]; }
function isDeload(week) {
  const phase = getPhase(week);
  if (phase.id === "race") return week === PROGRAM_WEEKS;
  const idx = week - phase.range[0];
  return idx > 0 && (idx + 1) % 4 === 0 && phase.id !== "peak";
}
function weekIntensity(week) {
  const phase = getPhase(week);
  const [start, end] = phase.range;
  const [loI, hiI] = phase.intensity;
  const span = Math.max(1, end - start);
  const t = (week - start) / span;
  let pct = loI + (hiI - loI) * t;
  if (isDeload(week)) pct *= 0.85;
  return pct;
}
function allEntries(logs) {
  return Object.values(logs || {}).flatMap((day) =>
    Object.entries(day.entries || {}).map(([exId, e]) => ({ ...e, exId, week: day.week }))
  );
}
function allCompletedDays(logs) {
  return Object.values(logs || {}).flatMap((day) =>
    Object.entries(day.days || {}).filter(([, d]) => d.completedAt).map(([dayKey, d]) => ({ dayKey, week: day.week, ...d }))
  );
}
function adaptiveFactor(logs, liftKey) {
  const entries = allEntries(logs).filter((e) => e.liftKey === liftKey).sort((a, b) => b.week - a.week).slice(0, 2);
  if (entries.length === 0) return 1;
  const avgRpe = entries.reduce((s, e) => s + (e.rpe || 7), 0) / entries.length;
  if (avgRpe <= 6.5) return 1.03;
  if (avgRpe >= 8.7) return 0.95;
  return 1;
}
function mainLiftWeight(profile, logs, liftKey, week) {
  const oneRm = profile[liftKey];
  if (!oneRm) return null;
  return roundBar(oneRm * weekIntensity(week) * adaptiveFactor(logs, liftKey));
}
// Overhead press runs its own flat +2.5kg/week progression instead of the shared %1RM phase
// curve — the phase curve was landing too light for OHP specifically. Starts at 60% of 1RM
// and climbs 2.5kg every week, capped just under 1RM for safety; deload weeks still back off.
function ohpWeight(profile, week) {
  const oneRm = profile.ohp;
  if (!oneRm) return null;
  const base = roundBar(oneRm * 0.6);
  const raw = Math.min(base + (week - 1) * 2.5, oneRm * 0.95);
  return roundBar(isDeload(week) ? raw * 0.85 : raw);
}
function getLastEntry(logs, exId, beforeWeek) {
  const matches = allEntries(logs).filter((e) => e.exId === exId && e.week < beforeWeek && e.weight != null);
  if (matches.length === 0) return null;
  return matches.sort((a, b) => b.week - a.week)[0];
}

const DAY_DEFS_H2 = [
  { key: "mon", label: "Monday", mins: 45 },
  { key: "tue", label: "Tuesday", mins: 45 },
  { key: "thu", label: "Thursday", mins: 45 },
  { key: "sat", label: "Saturday", mins: 90 },
];
function getDayDefs(template, equipment) {
  if (template !== "hyrox2") return DAY_DEFS;
  // The weekend session always uses the internal key "sat" so logs stay consistent; only the label changes.
  return DAY_DEFS_H2.map((d) => (d.key === "sat" && equipment?.weekendSun ? { ...d, label: "Sunday" } : d));
}
const isFixedTemplate = (t) => t === "raceprep" || t === "hyrox2";
const DAY_DEFS = [
  { key: "mon", label: "Monday", mins: 45 },
  { key: "tue", label: "Tuesday", mins: 45 },
  { key: "thu", label: "Thursday", mins: 45 },
  { key: "fri", label: "Friday", mins: 45 },
  { key: "sat", label: "Saturday", mins: 60 },
];

function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function seededShuffle(arr, seed) {
  const rand = mulberry32(seed);
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Weekday conditioning finishers: mixed AMRAP / For Time mini-workouts (no single-move
// repeats). All built from equipment already in the garage — no sled push here (no handles
// to push it with; sled pull is still fine and lives on Saturday's Hyrox sim), no jumping
// movements (reverse lunges instead), pull-ups always kept to a short 3-5 rep range so
// grip/arms don't burn out early in a finisher.
// Engine station auto-swaps to the rower once that's switched on in Settings; the
// leg-power station auto-swaps to wall balls once that's switched on too.
function engineStation(equipment) { return equipment?.rower ? "Row" : "Ski Erg"; }
function legPowerStation(equipment, dbW) {
  return equipment?.wallball ? { name: "Wall balls", detail: "12 reps" } : { name: `DB thrusters (${dbW}kg pair)`, detail: "10 reps" };
}
const MIXED_FINISHERS = [
  {
    key: "engineLadder", title: "Engine Ladder", format: "AMRAP", capMin: (bump) => 12 + bump,
    blocks: (equipment, kbW) => [
      { name: `${engineStation(equipment)} — 200m`, detail: "Steady pace, hold it every round" },
      { name: `Kettlebell swings (${kbW}kg)`, detail: "12 reps" },
      { name: "Pull-ups", detail: "3-5 reps" },
      { name: "Reverse lunges", detail: "10 reps (5/leg), controlled — no jumping" },
    ],
  },
  {
    key: "gripGrind", title: "Grip & Grind", format: "AMRAP", capMin: (bump) => 12 + bump,
    blocks: (equipment, kbW) => [
      { name: "Farmer's carry (trap bar or heavy DBs)", detail: "40m" },
      { name: "Burpees", detail: "8 reps" },
      { name: "Pull-ups", detail: "3-5 reps" },
      { name: `KB goblet squat (${kbW}kg)`, detail: "10 reps" },
    ],
  },
  {
    key: "fullBodyCycle", title: "Full Body Cycle", format: "AMRAP", capMin: (bump) => 14 + bump,
    blocks: (equipment, kbW, dbW) => [
      { name: "Battle rope waves", detail: "30s max effort" },
      { name: "Reverse lunges", detail: "10 reps (5/leg), controlled — no jumping" },
      { name: `${engineStation(equipment)} — 200m`, detail: "Push the pace" },
      legPowerStation(equipment, dbW),
    ],
  },
  {
    key: "sprintChipper", title: "Sprint Chipper", format: "AMRAP", capMin: (bump) => 10 + bump,
    blocks: (equipment, kbW) => [
      { name: "Treadmill sprints", detail: "150m hard" },
      { name: `Kettlebell swings (${kbW}kg)`, detail: "15 reps" },
      { name: "Pull-ups", detail: "3-5 reps" },
    ],
  },
  {
    key: "carryCore", title: "Carry & Core", format: "AMRAP", capMin: (bump) => 14 + bump,
    blocks: (equipment, kbW, dbW) => [
      { name: "Farmer's carry — heavy & short (grip fatigue)", detail: "20m, near-max load" },
      legPowerStation(equipment, dbW),
      { name: "Battle rope waves", detail: "30s max effort" },
      { name: "Reverse lunges", detail: "10 reps (5/leg), controlled — no jumping" },
    ],
  },
  {
    key: "ladderDown", title: "The Ladder Down", format: "For Time", rounds: () => "21-15-9 reps",
    blocks: (equipment, kbW) => [
      { name: `Kettlebell swings (${kbW}kg)`, detail: "21-15-9" },
      { name: "Burpees", detail: "21-15-9" },
    ],
  },
  {
    key: "fiveRounds", title: "5 Rounds", format: "For Time", rounds: () => "5 rounds",
    blocks: (equipment) => [
      { name: `${engineStation(equipment)} — 200m`, detail: "Per round" },
      { name: "Reverse lunges", detail: "10 reps (5/leg), controlled — no jumping" },
      { name: "Pull-ups", detail: "3-5 reps" },
    ],
  },
  {
    key: "gripBuster", title: "Grip Buster", format: "For Time", rounds: () => "4 rounds",
    blocks: (equipment, kbW) => [
      { name: "Farmer's carry (trap bar or heavy DBs)", detail: "40m per round" },
      { name: `KB goblet squat (${kbW}kg)`, detail: "10 reps" },
      { name: "Pull-ups", detail: "3-5 reps" },
    ],
  },
  {
    key: "sprintStrength", title: "Sprint & Strength", format: "For Time", rounds: () => "5 rounds",
    blocks: (equipment, kbW, dbW) => [
      { name: "Treadmill sprints", detail: "150m per round" },
      { name: `DB thrusters (${dbW}kg pair)`, detail: "10 reps" },
    ],
  },
  {
    key: "gauntlet", title: "The Gauntlet", format: "For Time", rounds: () => "3 rounds",
    blocks: (equipment) => [
      { name: "Battle rope waves", detail: "30s max effort" },
      { name: "Burpees", detail: "10 reps" },
      { name: "Pull-ups", detail: "3-5 reps" },
      { name: `${engineStation(equipment)} — 250m`, detail: "Per round" },
    ],
  },
];
function getAutoFinisherKeys(equipment) { return MIXED_FINISHERS.map((w) => w.key); }
function getAllFinisherKeys(equipment) { return getAutoFinisherKeys(equipment); }
const FINISHER_META = Object.fromEntries(MIXED_FINISHERS.map((w) => [
  w.key,
  { label: w.title, space: w.format === "AMRAP" ? `AMRAP` : `For Time — ${w.rounds()}` },
]));
function condShort(week, style, equipment) {
  const workout = MIXED_FINISHERS.find((w) => w.key === style) || MIXED_FINISHERS[0];
  const bump = Math.min(3, Math.floor(week / 6));
  const kbW = nearestFrom(KB_WEIGHTS, 16 + bump * 2);
  const dbW = roundAdjDb(10 + bump * 2);
  return workout.blocks(equipment, kbW, dbW);
}
function condLabel(week, style) {
  const workout = MIXED_FINISHERS.find((w) => w.key === style) || MIXED_FINISHERS[0];
  const bump = Math.min(3, Math.floor(week / 6));
  return workout.format === "AMRAP" ? `AMRAP · ${workout.capMin(bump)} MIN` : `FOR TIME · ${workout.rounds()}`;
}
// Deterministic-but-varied weekly assignment: shuffles the mixed-workout library with the
// week number as a seed, so the mix is different week to week but stable if you revisit a week.
function weeklyFinisherAssignment(week, equipment) {
  const order = seededShuffle(getAutoFinisherKeys(equipment), week * 97 + 13);
  const days = ["mon", "tue", "thu", "fri"];
  const map = {};
  days.forEach((d, i) => (map[d] = order[i % order.length]));
  return map;
}

function hyroxSimSession(week, equipment, opts = {}) {
  const phase = getPhase(week);
  const runM = 1000; // flat 1km every week — matches real Hyrox spacing
  const stations = opts.stations || (phase.id === "foundation" ? 4 : phase.id === "build" ? 6 : phase.id === "race" ? 3 : 8);
  const kbSwingW = nearestFrom(KB_WEIGHTS, 16);
  const dbThrusterW = roundAdjDb(12);
  const rowStation = equipment?.rower
    ? { name: "Rowing — 1000m", detail: "Real Hyrox distance, steady power off the legs" }
    : { name: `KB swings (${kbSwingW}kg) — rowing sub`, detail: "No rower: max-effort KB swings for the same interval" };
  const wallballStation = equipment?.wallball
    ? { name: "Wall Balls — 100 reps", detail: "Real Hyrox rep count, break early rather than grind late" }
    : opts.shoulderSafe
      ? { name: `KB goblet squats (${nearestFrom(KB_WEIGHTS, 20)}kg) — wall ball sub`, detail: "50 reps, no overhead work while the shoulder recovers" }
      : { name: `DB thrusters (${dbThrusterW}kg pair) — wall ball sub`, detail: "No wall ball: thrusters mimic leg-drive-to-overhead" };
  const pool = [
    { name: "Ski Erg", detail: "250-500m depending on station count" },
    { name: "Farmer's carry (trap bar or heavy DBs)", detail: "50m, moderate-heavy load — sled push sub (no handles to push with)" },
    { name: "Sled Pull (Bulldog Saxon)", detail: "25m back, rope/strap pull" },
    { name: "Burpee broad jumps", detail: "15-20m worth of reps" },
    rowStation,
    { name: "Weighted lunges (vest or dip belt)", detail: "40-50m, controlled depth" },
    wallballStation,
    { name: `KB swings, heavy (${nearestFrom(KB_WEIGHTS, 24)}kg)`, detail: "20-25 reps, hip-driven power" },
  ];
  return { title: `Hyrox Simulation — ${stations} station${stations > 1 ? "s" : ""}`, intro: `Run ${runM}m between every station, race-effort pace, station straight into the next run.`, stations: pool.slice(0, stations) };
}

// 5-minute dynamic warm-up, tailored to what each day asks of the body.
function dynamicWarmup(dayKey) {
  const sets = {
    mon: [
      { name: "Leg swings (front-back + side-side)", seconds: 60, detail: "10/leg each direction, hold wall/rack for balance" },
      { name: "Bodyweight squats", seconds: 60, detail: "Slow and controlled, full depth" },
      { name: "Walking lunges", seconds: 60, detail: "10 steps/leg, add a torso rotation at the bottom" },
      { name: "Glute bridges", seconds: 60, detail: "15 reps, squeeze at the top" },
      { name: "Empty bar good mornings", seconds: 60, detail: "10 reps, prime the hips and hamstrings" },
    ],
    tue: [
      { name: "Arm circles", seconds: 45, detail: "Small to large, both directions" },
      { name: "Band-free shoulder dislocates (broomstick/bar)", seconds: 60, detail: "Wide grip, slow pass over head" },
      { name: "Scapular pull-ups", seconds: 60, detail: "10 reps, hang and shrug without bending arms" },
      { name: "Push-up to downward dog", seconds: 60, detail: "8 reps, open the chest and shoulders" },
      { name: "Light Swiss bar bench (empty)", seconds: 75, detail: "2 sets x 8, groove the shoulder-friendly path" },
    ],
    thu: [
      { name: "Leg swings + hip circles", seconds: 60, detail: "10/leg each direction" },
      { name: "Cat-cow", seconds: 45, detail: "Slow spinal flexion/extension" },
      { name: "Bodyweight RDL pattern", seconds: 60, detail: "10 reps, feel the hamstring stretch" },
      { name: "Glute bridges", seconds: 60, detail: "15 reps" },
      { name: "Inchworms to hamstring stretch", seconds: 75, detail: "6 reps, walk hands out slow" },
    ],
    fri: [
      { name: "Jumping jacks", seconds: 60, detail: "Raise the heart rate" },
      { name: "High knees", seconds: 45, detail: "On the spot or 10m there-and-back" },
      { name: "Arm circles + band-free pass-throughs", seconds: 45, detail: "Loosen shoulders for the press" },
      { name: "Bodyweight squats", seconds: 60, detail: "12 reps" },
      { name: "Mountain climbers", seconds: 60, detail: "30s on, controlled pace" },
    ],
    sat: [
      { name: "Easy jog or row/ski erg", seconds: 90, detail: "Very light effort, just get blood moving" },
      { name: "Leg swings + walking lunges", seconds: 60, detail: "Loosen hips for running and carries" },
      { name: "Arm circles + scap pull-ups", seconds: 45, detail: "Prep shoulders for carries and presses" },
      { name: "2-3 build-up strides", seconds: 60, detail: "Easy to race-pace, short and sharp" },
      { name: "Ski erg primer", seconds: 45, detail: "Light pulls, groove the hip hinge" },
    ],
  };
  return sets[dayKey] || [];
}

/* =========================================================================
   STRENGTH TEMPLATES
   Swappable programming styles. "default" uses this app's built-in 5-phase
   %1RM periodization (see PHASES above). Everything else replaces just the
   MAIN lift's sets/reps/weight logic — accessories, warmups, and
   conditioning stay the same either way (Simple & Sinister is the one
   exception: it replaces the whole strength block, see below).
   ======================================================================= */
const STRENGTH_TEMPLATES = [
  { id: "default", name: "My Trainer Default", blurb: "This app's built-in 5-phase periodized build toward Hyrox." },
  { id: "5x5", name: "5x5 Linear", blurb: "Classic beginner strength: 5 sets of 5, small weekly weight jumps, light deload every 6th week." },
  { id: "531", name: "Wendler 5/3/1", blurb: "4-week waves off a 90%-of-1RM training max. One heavy top set each week, training max climbs each cycle." },
  { id: "rpt", name: "Reverse Pyramid (RPT)", blurb: "One heavy top set, then two lighter back-off sets with a couple more reps." },
  { id: "doubleprog", name: "Double Progression", blurb: "Hold a weight across a 6-10 rep range — only add weight once every set hits 9-10 reps." },
  { id: "hyrox2", name: "Hyrox #2: Singles Build", blurb: "4 sessions a week for a single-athlete race: Strength + Wall Balls, a Run day (5K minimum), Sled Strength, and a Saturday Hyrox sim with 1km runs. Built for fat loss and a stronger sled push." },
  { id: "raceprep", name: "Race Prep — Endurance/HIIT", blurb: "Final-weeks block: 40-min endurance + HIIT sessions, no pull-ups or overhead pressing, strength kept ticking over, Saturday Hyrox sim kept, auto-tapers into race week." },
  { id: "simplesinister", name: "Simple & Sinister", blurb: "Pavel Tsatsouline's kettlebell standard: swings + Turkish get-ups, most days, building toward your heaviest bell." },
];

function tmFromOneRm(oneRm) { return oneRm * 0.9; } // Wendler training max

function isLowerLift(liftKey) { return liftKey === "squat" || liftKey === "trapDeadlift"; }

// Builds the main-lift entry/entries for a given template. Returns an array
// (usually length 1, length 2 for RPT's top set + back-off sets).
function buildMainEntries(template, dayKey, liftKey, name, equipment, profile, logs, week, defaultSets, defaultReps) {
  const oneRm = profile[liftKey];
  const id = `${dayKey}-${liftKey}`;
  if (!oneRm) {
    return [{ id, name, equipment, sets: defaultSets, reps: defaultReps, weightKg: null, liftKey, trackWeight: true, note: "Set your 1RM in Setup for a weight recommendation" }];
  }

  if (template === "5x5") {
    const isDeloadWk = week % 6 === 0;
    const inc = isLowerLift(liftKey) ? 2.5 : 1.25;
    const w = roundBar((oneRm * 0.7 + (week - 1) * inc) * (isDeloadWk ? 0.85 : 1));
    return [{ id, name, equipment, sets: 5, reps: "5", weightKg: w, liftKey, trackWeight: true, note: isDeloadWk ? "Deload week — lighter, same reps" : undefined }];
  }

  if (template === "531") {
    const tm = tmFromOneRm(oneRm);
    const cycle = Math.floor((week - 1) / 4);
    const cycleBump = isLowerLift(liftKey) ? 5 : 2.5;
    const cycledTm = tm + cycle * cycleBump;
    const wkInCycle = ((week - 1) % 4) + 1;
    const table = {
      1: { pcts: [0.65, 0.75, 0.85], reps: "5/5/5+" },
      2: { pcts: [0.70, 0.80, 0.90], reps: "3/3/3+" },
      3: { pcts: [0.75, 0.85, 0.95], reps: "5/3/1+" },
      4: { pcts: [0.40, 0.50, 0.60], reps: "5/5/5" },
    }[wkInCycle];
    const topW = roundBar(cycledTm * table.pcts[2]);
    const note = wkInCycle === 4
      ? "Deload week — light triples, technique focus"
      : `Ramp up: ${Math.round(table.pcts[0] * 100)}% → ${Math.round(table.pcts[1] * 100)}% → top set shown (${Math.round(table.pcts[2] * 100)}% of training max)`;
    return [{ id, name, equipment, sets: 3, reps: table.reps, weightKg: topW, liftKey, trackWeight: true, note }];
  }

  if (template === "rpt") {
    const pct = Math.min(0.83, 0.68 + (week - 1) * 0.006);
    const topW = roundBar(oneRm * pct);
    const backoffW = roundBar(topW * 0.9);
    return [
      { id, name: `${name} — Top Set`, equipment, sets: 1, reps: "4-6", weightKg: topW, liftKey, trackWeight: true, note: "Heaviest set of the day — go here first" },
      { id: `${id}-backoff`, name: `${name} — Back-off Sets`, equipment, sets: 2, reps: "6-8", weightKg: backoffW, trackWeight: true },
    ];
  }

  if (template === "doubleprog") {
    const priorEntries = allEntries(logs).filter((e) => e.liftKey === liftKey && e.week < week).sort((a, b) => b.week - a.week);
    let w;
    if (!priorEntries.length) {
      w = roundBar(oneRm * 0.7);
    } else {
      const last = priorEntries[0];
      const repVals = (last.repsPerSet || []).map(Number).filter((n) => !isNaN(n) && n > 0);
      const hitTop = repVals.length > 0 && repVals.every((r) => r >= 9);
      const inc = isLowerLift(liftKey) ? 2.5 : 1.25;
      w = roundBar((last.weight || oneRm * 0.7) + (hitTop ? inc : 0));
    }
    return [{ id, name, equipment, sets: 3, reps: "6-10", weightKg: w, liftKey, trackWeight: true, note: "Add weight next time only once every set hits 9-10 reps" }];
  }

  // "default" template is handled by the caller using the phase-based mainLiftWeight() —
  // buildMainEntries is never called for it.
  return null;
}

// Simple & Sinister ramps kettlebell weight toward your heaviest owned bell (25kg) over
// the program. True "Simple" standard is 32kg — noted in-app once you're at your max.
function simpleSinisterWeight(week) {
  if (week <= 4) return 12;
  if (week <= 10) return 16;
  if (week <= 18) return 20;
  return 25;
}
function buildSimpleSinisterDay(dayKey, week, finisherFor, warmup, equipment) {
  const swingW = simpleSinisterWeight(week);
  const tguW = nearestFrom(KB_WEIGHTS, Math.max(12, swingW - 4));
  return {
    dayType: "Simple & Sinister", warmup,
    strength: [
      { id: `${dayKey}-ssswings`, name: `Kettlebell Swings (${swingW}kg)`, equipment: "single kettlebell", sets: 10, reps: "10 (EMOM style, ~1 min/set)", weightKg: swingW, trackWeight: true, note: swingW < 25 ? "Building toward your heaviest KB (25kg)" : "At your heaviest available KB — true Simple standard is 32kg if you pick one up later" },
      { id: `${dayKey}-sstgu`, name: `Turkish Get-Ups (${tguW}kg)`, equipment: "single kettlebell", sets: 10, reps: "1/side, alternate", weightKg: tguW, trackWeight: true },
    ],
    conditioning: condShort(week, finisherFor(dayKey), equipment), conditioningKey: finisherFor(dayKey), conditioningLabel: condLabel(week, finisherFor(dayKey)),
  };
}

/* =========================================================================
   RACE PREP (final-weeks endurance / HIIT block)
   40-minute sessions: ~5 warm-up + ~7 strength primer + ~26 conditioning + ~2 cool-down.
   Shoulder-friendly: no pull-ups, dips, overhead pressing or battle ropes. Strength is
   kept ticking over with leg/hip work only. Stage is keyed off weeks LEFT before race
   day (PROGRAM_WEEKS - week), so it tapers correctly however many weeks you set.
   ======================================================================= */
function racePrepStage(week) {
  const left = Math.max(0, PROGRAM_WEEKS - week);
  if (left >= 3) return { id: "build", name: "Engine Build", left };
  if (left === 2) return { id: "peak", name: "Peak Load", left };
  if (left === 1) return { id: "sharpen", name: "Sharpen", left };
  return { id: "race", name: "Race Week", left };
}

function racePrepWarmup(dayKey) {
  const w = [
    { name: dayKey === "sat" ? "Easy jog (treadmill, 1% incline)" : "Easy walk to jog (treadmill, 1% incline)", seconds: dayKey === "sat" ? 150 : 120, detail: "Build gradually, nose-breathing pace" },
    { name: "Leg swings + hip circles", seconds: 60, detail: "10/leg each direction, hold the rack for balance" },
    { name: "Bodyweight squats + reverse lunges", seconds: 60, detail: "10 squats, then 5 lunges/leg" },
    { name: "Glute bridges", seconds: 45, detail: "12 reps, squeeze at the top" },
    dayKey === "sat"
      ? { name: "2 x 20s strides", seconds: 60, detail: "Smooth, fast, not a sprint" }
      : { name: "Gentle shoulder rolls (no load)", seconds: 30, detail: "Small pain-free circles, nothing forced" },
  ];
  return w;
}

function buildRacePrepDay(dayKey, week, profile, equipment) {
  const stage = racePrepStage(week);
  const warmup = racePrepWarmup(dayKey);
  const kb = (t) => nearestFrom(KB_WEIGHTS, t);
  const eng = equipment?.rower ? "Row" : "Ski Erg";
  const engNote = equipment?.rower ? "" : " (low damper, hips drive it, easy on the arms)";
  const dl = profile?.trapDeadlift;
  const note = "Shoulder-safe session: no pull-ups, dips or overhead pressing. If anything makes the right shoulder twinge, swap that station for the treadmill or a carry and carry on.";
  const mk = (id, name, eq, sets, reps, weightKg, extra) => ({ id: `${dayKey}-rp-${id}`, name, equipment: eq, sets, reps, weightKg: weightKg ?? null, trackWeight: true, ...(extra || {}) });
  const race = stage.id === "race";
  const peak = stage.id === "peak";
  const sharpen = stage.id === "sharpen";

  /* ---------- RACE WEEK: short, sharp, fresh ---------- */
  if (race) {
    if (dayKey === "mon") return { dayType: "Race Week — Tempo Touch", mins: 30, note, warmup, strength: [mk("goblet", "KB goblet squat (light)", `${kb(16)}kg kettlebell`, 2, "8", kb(16))], conditioning: [
      { name: "Treadmill race-pace blocks", detail: "3 x 4 min at race pace (RPE 7-8), 2 min easy walk/jog between" },
      { name: "Easy jog", detail: "6 min easy, then walk 2 min" },
    ], conditioningLabel: "3 x 4 MIN RACE PACE" };
    if (dayKey === "tue") return { dayType: "Race Week — Sharpen", mins: 30, note, warmup, strength: [mk("stepup", "Bodyweight step-ups", "box or bench", 2, "8/leg", null)], conditioning: [
      { name: "Treadmill 400m repeats", detail: "6 x 400m at race pace, 90s walk between" },
      { name: `${eng} 3 x 250m${engNote}`, detail: "Smooth and controlled, 60s rest" },
    ], conditioningLabel: "6 x 400M + ENGINE" };
    if (dayKey === "thu") return { dayType: "Race Week — Easy Engine", mins: 30, note, warmup, strength: [mk("lunge", "Bodyweight reverse lunges", "bodyweight", 2, "8/leg", null)], conditioning: [
      { name: "Easy treadmill jog", detail: "10 min at RPE 5, conversational" },
      { name: `${eng} steady${engNote}`, detail: "5 min easy" },
      { name: "Farmer's carry (light)", detail: "2 x 40m, tall posture, easy grip" },
    ], conditioningLabel: "EASY 20 MIN" };
    if (dayKey === "fri") return { dayType: "Race Week — Opener", mins: 25, note, warmup, strength: [mk("goblet", "KB goblet squat (light)", `${kb(16)}kg kettlebell`, 2, "6", kb(16))], conditioning: [
      { name: "Mini race rounds at 70% effort", detail: "2 rounds: 400m run, then 250m engine, then 25m farmer's carry. Stop feeling fresh." },
    ], conditioningLabel: "2 MINI ROUNDS" };
    if (dayKey === "sat") return { dayType: "Day-Before Shakeout", mins: 20, note: "Nothing hard today. Lay out kit, hydrate, eat well, early night. Race is tomorrow.", warmup: [], sim: {
      title: "Shakeout — 20 min easy",
      intro: "Keep it short and relaxed. You should finish wanting more.",
      stations: [
        { name: "Easy jog", detail: "10 min, RPE 4-5" },
        { name: "4 x 20s strides", detail: "Race-pace feel, 60s walk between" },
        { name: "Mobility", detail: "5 min hips, calves, thoracic spine. Shoulder rolls, pain-free only." },
      ],
    } };
    return null;
  }

  /* ---------- BUILD / PEAK / SHARPEN ---------- */
  if (dayKey === "mon") {
    const reps = sharpen ? "3 x 6 min at slightly faster (race pace, RPE 8), 2 min easy between" : peak ? "4 x 6 min at RPE 7-8, 90s walk/jog between" : "4 x 5 min at RPE 7 (comfortably hard), 90s walk/jog between";
    return { dayType: "Run Engine — Tempo", mins: 40, note, warmup,
      strength: [
        mk("deadlift", "Trap bar deadlift (maintenance)", "25kg trap bar", 3, "5", dl ? roundBar(dl * 0.7) : null, { liftKey: "trapDeadlift" }),
        mk("goblet", "KB goblet squat", `${kb(20)}kg kettlebell`, 2, "10", kb(20)),
      ],
      conditioning: [
        { name: "Treadmill tempo intervals (1% incline)", detail: reps },
        { name: "Cool-down", detail: sharpen ? "4 min easy jog, then 2 min walk" : "2 min easy walk, quick hip stretch" },
      ],
      conditioningLabel: sharpen ? "3 x 6 MIN TEMPO" : peak ? "4 x 6 MIN TEMPO" : "4 x 5 MIN TEMPO" };
  }
  if (dayKey === "tue") {
    const cycle = (peak || sharpen) ? 5 : 6;
    const rounds = peak ? 5 : sharpen ? 4 : 4;
    const total = cycle * rounds;
    const blocks = [
      { name: `EMOM ${total} min: ${cycle}-minute cycle x ${rounds}`, detail: cycle === 6 ? "~40s of work, rest the remainder of the minute. Minute 6 is a full rest." : "~40s of work, rest the remainder of the minute. Same cycle, no rest minute: tougher." },
      { name: `Min 1: ${eng} 200m${engNote}`, detail: "Strong but smooth" },
      { name: `Min 2: Kettlebell swings (${kb(peak ? 20 : 16)}kg)`, detail: "15 reps" },
      { name: "Min 3: Reverse lunges", detail: "12 reps (6/leg), no jumping" },
      { name: "Min 4: Step-back burpees", detail: "8 reps, step back and step in, no jump" },
      { name: `Min 5: KB goblet squat (${kb(20)}kg)`, detail: "12 reps" },
    ];
    return { dayType: "HIIT — Legs & Engine", mins: 40, note, warmup,
      strength: [
        mk("stepup", "Weighted step-ups", "vest or dumbbells", 3, "8/leg", null),
        mk("carry", "Farmer's carry (heavy)", "trap bar or heavy dumbbells", 3, "40m", null),
      ],
      conditioning: blocks, conditioningLabel: `EMOM ${total} MIN` };
  }
  if (dayKey === "thu") {
    const rounds = sharpen ? 2 : 3;
    const runMin = peak ? 5 : sharpen ? 4 : 4;
    return { dayType: "Aerobic Base + Carries", mins: 40, note, warmup,
      strength: [mk("lunge", "Weighted walking lunges", "vest or dumbbells", 3, "10/leg", null)],
      conditioning: [
        { name: `${rounds} rounds, steady and controlled`, detail: sharpen ? "A touch quicker than build weeks, still RPE 7 max" : "RPE 6-7. You can talk in short sentences." },
        { name: `Treadmill run, ${runMin} min`, detail: "1% incline, even pace" },
        { name: `${eng} 400m${engNote}`, detail: "Steady" },
        { name: "Farmer's carry", detail: "2 x 40m, tall posture, 1 min easy walk after" },
        ...(sharpen ? [{ name: "Easy finish", detail: "6 min easy jog" }] : []),
      ],
      conditioningLabel: `${rounds} ROUNDS STEADY` };
  }
  if (dayKey === "fri") {
    const amrap = peak ? 22 : sharpen ? 16 : 20;
    return { dayType: "HIIT Circuit", mins: 40, note, warmup,
      strength: [
        mk("speedpull", "Trap bar deadlift (light, speed pulls)", "25kg trap bar", 3, "3", dl ? roundBar(dl * 0.6) : null, { liftKey: "trapDeadlift" }),
        mk("goblet", "KB goblet squat", `${kb(20)}kg kettlebell`, 2, "10", kb(20)),
      ],
      conditioning: [
        { name: `AMRAP ${amrap} min`, detail: "As many rounds as possible, move steadily, don't redline in round 1" },
        { name: "Treadmill sprint", detail: "200m hard (RPE 8)" },
        { name: `Kettlebell swings (${kb(peak ? 20 : 16)}kg)`, detail: "12 reps" },
        { name: `KB goblet squat (${kb(20)}kg)`, detail: "10 reps" },
        { name: "Step-back burpees", detail: "6 reps, no jump" },
        { name: `${eng} 150m${engNote}`, detail: "Fast and smooth" },
        { name: "Finisher: farmer's carry", detail: sharpen ? "3 x 40m heavy, 30s rest" : "4 x 40m heavy, 30s rest" },
      ],
      conditioningLabel: `AMRAP ${amrap} MIN` };
  }
  if (dayKey === "sat") {
    // Keep the normal Hyrox simulation: full length, 1km runs. Station count follows the stage.
    const stations = peak ? 8 : 6;
    return { dayType: "Hyrox Simulation", mins: 60, note, warmup, sim: hyroxSimSession(week, equipment, { stations, shoulderSafe: true }) };
  }
  return null;
}

/* =========================================================================
   HYROX #2 — SINGLES BUILD (4 sessions a week)
   Mon Strength + Wall Balls · Tue Run (5K minimum) · Thu Sled Strength · Sat Single-athlete Hyrox sim
   Stages are keyed off PROGRAM_WEEKS (set from block start date -> race date), so the plan
   stretches or squeezes to fit however many weeks sit between the two.
   ======================================================================= */
function h2Phases() {
  const W = PROGRAM_WEEKS;
  const pre = Math.max(2, W - 6);
  const base = Math.max(1, Math.round(pre * 0.45));
  const build = Math.max(1, pre - base);
  const specific = Math.max(1, W - base - build - 2);
  let c = 1;
  const mk = (id, name, n, focus) => { const range = [c, c + n - 1]; c += n; return { id, name, range, focus }; };
  return [
    mk("base", "Base", base, "Aerobic base, leg strength, learn the stations"),
    mk("build", "Build", build, "More run volume, heavier legs, sled power"),
    mk("specific", "Race Specific", specific, "Full single-athlete sims at race effort"),
    mk("sharpen", "Sharpen", 1, "Cut volume, keep the intensity"),
    mk("race", "Race Week", 1, "Fresh legs, race plan"),
  ];
}
function h2Stage(week) {
  const list = h2Phases();
  const p = list.find((x) => week >= x.range[0] && week <= x.range[1]) || list[list.length - 1];
  return { ...p, left: Math.max(0, PROGRAM_WEEKS - week) };
}
function h2Deload(week) { const s = h2Stage(week); return (s.id === "base" || s.id === "build") && week % 4 === 0; }
// Non-deload weeks completed before this one, inside the named phases (drives the run progression).
function h2Count(week, ids) {
  let n = 0;
  for (let w = 1; w < week; w++) { if (ids.includes(h2Stage(w).id) && !h2Deload(w)) n++; }
  return n;
}
function h2Pct(week) {
  const s = h2Stage(week);
  const len = s.range[1] - s.range[0] + 1;
  const t = len > 1 ? (week - s.range[0]) / (len - 1) : 0;
  const [lo, hi] = { base: [0.65, 0.72], build: [0.72, 0.78], specific: [0.75, 0.8], sharpen: [0.65, 0.65], race: [0.55, 0.55] }[s.id];
  const p = lo + (hi - lo) * t;
  return h2Deload(week) ? p * 0.85 : p;
}
function h2Sets(week) {
  const s = h2Stage(week);
  if (s.id === "race") return 2;
  if (h2Deload(week)) return 2;
  return s.id === "specific" ? 4 : 3;
}
const r5 = (x) => Math.round(x / 5) * 5;

function h2WallBallBlock(week, equipment) {
  const s = h2Stage(week);
  const care = equipment?.shoulderCare !== false;
  const real = !!equipment?.wallball;
  const kb = nearestFrom(KB_WEIGHTS, 12);
  const db = roundAdjDb(14);
  const moveA = real ? "Wall balls" : `Goblet squats, single DB (${db}kg)`;
  const moveB = real ? "Wall balls" : care ? `KB squat + drive (${kb}kg, KB to chin height)` : `KB thrusters (${kb}kg)`;
  const how = real ? "Real wall balls: 6kg ball to the 3m target." : care ? "Shoulder care is on: drive hard from the legs and stop the KB at chin height, no overhead lockout." : "Squat deep, drive hard, KB to full overhead lockout.";
  let total;
  if (s.id === "race") total = 40;
  else if (s.id === "sharpen" || h2Deload(week)) total = 60;
  else if (s.id === "base") total = 60 + 10 * Math.min(3, h2Count(week, ["base"]));
  else total = 100;
  let blocks;
  if (s.id === "specific") {
    blocks = [
      { name: "100 reps for time", detail: "Target 6-7 min. Break it 25/25/25/25 with 15-20s rests, alternate A and B every 25. Even cadence, about 12 reps a minute." },
      { name: `A: ${moveA}`, detail: how },
      { name: `B: ${moveB}`, detail: "Same sets, same rhythm." },
    ];
  } else if (s.id === "build") {
    blocks = [
      { name: "4 x 25 reps, 60s rest", detail: "Alternate A and B each set. Settle into a cadence you could hold for 100." },
      { name: `A: ${moveA}`, detail: how },
      { name: `B: ${moveB}`, detail: "Same sets, same rhythm." },
    ];
  } else {
    blocks = [
      { name: `EMOM ${total / 10} min`, detail: "10 reps every minute, alternate A and B each minute. Rest whatever is left of the minute." },
      { name: `A: ${moveA}`, detail: how },
      { name: `B: ${moveB}`, detail: "Same 10 reps." },
    ];
  }
  return { blocks, label: `${total} WALL BALL REPS` };
}

function h2MonDay(week, profile, equipment, warmup, mk) {
  const s = h2Stage(week);
  const care = equipment?.shoulderCare !== false;
  const eng = equipment?.rower ? "Row" : "Ski Erg";
  const pct = h2Pct(week);
  const sets = h2Sets(week);
  const reps = { base: "8", build: "6", specific: "5", sharpen: "5", race: "5" }[s.id];
  const sq = profile?.squat ? roundBar(profile.squat * pct) : null;
  const bn = profile?.swissBench ? roundBar(profile.swissBench * pct) : null;
  const noRm = "Set your 1RM in Settings for a weight recommendation";
  const wb = h2WallBallBlock(week, equipment);
  const note = care ? "Shoulder care is on: Swiss bar bench stays (neutral grip), rows replace pull-ups, nothing overhead. Stop any lift that pinches." : "Superset the lifts to keep the session moving.";

  if (s.id === "race") {
    return { dayType: "Race Week: Primer", mins: 30, note: "Short, light, fresh. Nothing to prove this week.", warmup,
      strength: [mk("squat", "Back Squat (light)", "20kg barbell + plates, squat rack", 2, "5", sq, { liftKey: "squat", note: sq == null ? noRm : undefined })],
      conditioning: [...wb.blocks, { name: `${eng}: 4 x 20s hard, 40s easy`, detail: "Smooth and quick, finish feeling fresh." }],
      conditioningLabel: wb.label, condHeading: "WALL BALL PRIMER" };
  }
  const strength = [
    mk("squat", "Back Squat", "20kg barbell + plates, squat rack", sets, reps, sq, { liftKey: "squat", note: sq == null ? noRm : undefined }),
    mk("bench", "Swiss Bar Bench Press", "28kg Swiss bar", Math.min(3, sets), reps, bn, { liftKey: "swissBench", note: bn == null ? noRm : undefined }),
    care ? mk("row", "Single-arm DB row", "adjustable dumbbells", 3, "10/side") : mk("pullup", "Weighted pull-ups", "pull-up bar + dip belt", 3, "3-5"),
  ];
  const intervals = s.id === "sharpen" ? 6 : 8;
  return { dayType: "Strength + Wall Balls", mins: 45, note, warmup, strength,
    conditioning: [...wb.blocks, { name: `${eng} intervals: ${intervals} x (30s hard, 30s easy)`, detail: `${intervals} min total. Hips drive it, arms follow. This is the fat-burn finisher.` }],
    conditioningLabel: wb.label, condHeading: "WALL BALL ENGINE" };
}

function h2RunDay(week, warmup, mk) {
  const s = h2Stage(week);
  const deload = h2Deload(week);
  const nc = (name, detail) => ({ name, detail, noCount: true });
  const prehab = [
    mk("calf", "Single-leg calf raises", "bodyweight or a DB", 3, "12/leg", null, { trackWeight: false }),
    mk("slrdl", "Single-leg RDL (DB)", "adjustable dumbbells", 2, "8/leg"),
    mk("sideplank", "Side plank", "bodyweight", 2, "30s/side", null, { trackWeight: false }),
  ];
  // condFirst: show the RUN section (and its run log) above the prehab. runType groups runs for the run log.
  const base = { dayType: "Run Day", warmup, strength: prehab, strengthHeading: "RUNNER'S PREHAB (AFTER THE RUN)", condHeading: "RUN", condFirst: true };

  if (s.id === "race") {
    return { ...base, runType: "easy", dayType: "Race Week: Easy 5K", mins: 35, note: "Minimum 5K, all easy. You should finish feeling you could go again.",
      conditioning: [nc("Easy run, 5 km", "RPE 4-5, fully conversational. Treadmill at 1% incline or outside."), nc("4 x 20s strides", "Smooth and quick, walk back to recover.")], conditioningLabel: "5 KM EASY" };
  }
  if (s.id === "sharpen") {
    return { ...base, runType: "racepace", dayType: "Run Day: Race Pace", mins: 45, note: "Sharper, not longer. About 6 km in total.",
      conditioning: [nc("Warm-up, 1.5 km easy", "Build gently, RPE 4-5."), nc("3 x 1 km at Hyrox race effort", "RPE 7, 90s walk/jog between. Hold the same pace on all three."), nc("Cool-down, 1.5 km easy", "Walk the last 2 minutes.")], conditioningLabel: "3 x 1 KM" };
  }
  if (s.id === "base" || deload) {
    const c = h2Count(week, ["base"]);
    const dist = deload ? 5 : Math.min(7, 5 + 0.5 * c);
    return { ...base, runType: "easy", dayType: deload ? "Run Day: Easy 5K (Deload)" : "Run Day: Aerobic Base", mins: r5(dist * 6.5 + 4),
      note: deload ? "Deload week: keep it easy, the 5K minimum still counts." : "Easy aerobic running is what builds the engine. Slow enough to talk in full sentences.",
      conditioning: [nc(`Easy run, ${dist} km`, "RPE 5-6, conversational. Treadmill at 1% incline or outside. Don't chase pace."), ...(c >= 1 && !deload ? [nc("4 x 20s strides", "Quick and relaxed, walk back to recover.")] : [])],
      conditioningLabel: `${dist} KM EASY` };
  }
  const k = h2Count(week, ["build", "specific"]);
  const type = k % 3;
  if (type === 0) {
    const reps = s.id === "specific" ? Math.min(6, 5 + Math.floor(k / 3)) : 4 + Math.min(1, Math.floor(k / 3));
    const rest = s.id === "specific" ? "45-60s walk/jog" : "90s walk/jog";
    const eff = s.id === "specific" ? "Hyrox race effort (RPE 7). Keep every km within 10-15s of the first." : "Hard but controlled (RPE 7-8).";
    return { ...base, runType: "repeats", dayType: "Run Day: 1km Repeats", mins: r5(reps * 6.5 + 17), note: `About ${reps + 2} km in total. Weekday runs stay around 45-55 min, and the full 8 x 1km race rehearsal happens in your weekend sim.`,
      conditioning: [nc("Warm-up, 1 km easy", "Build gently, RPE 4-5."), nc(`${reps} x 1 km`, `${eff} Rest ${rest}.`), nc("Cool-down, 1 km easy", "Walk the last 2 minutes.")], conditioningLabel: `${reps} x 1 KM` };
  }
  if (type === 1) {
    const mins = s.id === "specific" ? 25 : 20 + Math.min(3, Math.floor(k / 3));
    return { ...base, runType: "tempo", dayType: "Run Day: Tempo", mins: r5(mins + 17), note: "Comfortably hard: you can say a few words, not a sentence.",
      conditioning: [nc("Warm-up, 10 min easy", "Build gently, RPE 4-5."), nc(`${mins} min tempo`, "RPE 7 and steady. Even pace beats a fast start."), nc("Cool-down, 5 min easy", "Walk the last 2 minutes.")], conditioningLabel: `${mins} MIN TEMPO` };
  }
  const km = Math.min(7.5, 6 + 0.5 * Math.floor(k / 2));
  return { ...base, runType: "long", dayType: "Run Day: Long Run", mins: r5(km * 6.5 + 4), note: "Your long run, kept to about 45 min on a weekday. Slow and steady, it builds the aerobic base for 8km of race running.",
    conditioning: [nc(`Long run, ${km} km`, "RPE 5-6, conversational. Take water if it's over 8 km. Last 1 km a touch quicker if you feel good.")], conditioningLabel: `${km} KM LONG` };
}

function h2ThuDay(week, profile, equipment, warmup, mk) {
  const s = h2Stage(week);
  const pct = h2Pct(week);
  const sets = h2Sets(week);
  const reps = { base: "6", build: "5", specific: "4", sharpen: "3", race: "3" }[s.id];
  const dl = profile?.trapDeadlift ? roundBar(profile.trapDeadlift * pct) : null;
  const noRm = "Set your 1RM in Settings for a weight recommendation";
  const kb20 = nearestFrom(KB_WEIGHTS, 20);
  const db = roundAdjDb(16);

  if (s.id === "race") {
    return { dayType: "Race Week: Legs Opener", mins: 25, note: "Light activation only. Stay fresh.", warmup,
      strength: [
        mk("goblet", "KB goblet squat", `${kb20}kg kettlebell`, 2, "8", kb20),
        mk("stepup", "Bodyweight step-ups", "box or bench", 2, "8/leg", null, { trackWeight: false }),
      ],
      conditioning: [{ name: "Farmer's carry (moderate)", detail: "2 x 40m, tall posture, easy grip." }], conditioningLabel: "ACTIVATION", condHeading: "FINISHER" };
  }
  const strength = [
    mk("deadlift", "Trap Bar Deadlift", "25kg trap bar", sets, reps, dl, { liftKey: "trapDeadlift", note: dl == null ? noRm : undefined }),
    mk("lunge", "Heavy walking lunges", "vest + dumbbells", s.id === "sharpen" ? 2 : 3, "20m", null, { note: "Think 'push the floor away', the same leg drive you use leaning into a sled." }),
    ...(s.id === "sharpen" ? [] : [
      mk("stepup", "Weighted step-ups (high box)", "vest or dumbbells", 3, "8/leg"),
      mk("split", "Bulgarian split squat", `adjustable dumbbells (${db}kg each to start)`, 3, "8/leg", db),
    ]),
  ];
  const rounds = s.id === "base" ? 2 : 3;
  const conditioning = s.id === "sharpen" ? [] : [
    { name: `${rounds} rounds, steady`, detail: "Minimal rest between moves. The carry builds the grip and trunk you need behind a sled." },
    { name: `Kettlebell swings (${kb20}kg)`, detail: "15 reps" },
    { name: "Farmer's carry (heavy)", detail: "40m, trap bar or heavy DBs" },
    { name: `KB goblet squat (${kb20}kg)`, detail: "10 reps" },
  ];
  return { dayType: "Leg Strength", mins: s.id === "sharpen" ? 35 : 45, note: "Leg strength for the sled. The sled work itself (push, drag, pull) lives in your weekend session, since it needs outdoor space.",
    warmup, strength, strengthHeading: "LEG STRENGTH", conditioning, conditioningLabel: conditioning.length ? `${rounds} ROUNDS` : "", condHeading: "FINISHER" };
}

function h2SimSession(week, equipment) {
  const s = h2Stage(week);
  const care = equipment?.shoulderCare !== false;
  const real = { sled: !!equipment?.sledPush, row: !!equipment?.rower, wb: !!equipment?.wallball };
  const rd = (x, step) => Math.round(x / step) * step;
  const warmup = dynamicWarmup("sat").map((w) => (care && /scap pull-ups/i.test(w.name) ? { ...w, name: "Arm circles + gentle shoulder rolls", detail: "Small, pain-free range, nothing loaded" } : w));

  if (s.id === "race") {
    return { dayType: "Race Weekend", mins: 20, note: "If you race today, run your own race. If your race is the other weekend day, today is a 15 min easy jog, 4 strides and mobility only.", warmup,
      sim: { title: "Race plan", intro: "Single-athlete race: 8 x 1km runs, 8 stations. Pace the first half like you have 90 minutes left in the tank.", stations: [
        { name: "Runs 1-3", detail: "10-15s per km slower than goal pace. Hold back, nose-breathing early." },
        { name: "Ski Erg (1000m)", detail: "Smooth, long pulls, hips drive it. Don't sprint it." },
        { name: "Sled push (50m)", detail: "Low and steady, short fast steps. Take a breath at the turn if you need one." },
        { name: "Sled pull (50m)", detail: "Hips low, hand over hand, keep the rope tight." },
        { name: "Burpee broad jumps (80m)", detail: "Step-back burpee if needed, steady rhythm." },
        { name: "Row, farmer's carry, lunges", detail: "Settle into each, don't rush the transitions." },
        { name: "Wall balls (100)", detail: "Sets of 15-20 from the start. Short breaks beat grinding to failure." },
      ] } };
  }
  let n, f;
  if (s.id === "base") { n = 4; f = 0.5; }
  else if (s.id === "build") { n = 6; f = 0.75; }
  else if (s.id === "specific") { n = s.left === 4 || s.left === 3 ? 8 : 6; f = 1; }
  else { n = 4; f = 1; }
  if (h2Deload(week)) n = Math.max(3, n - 1);

  // Base and build weekends open with a fresh-legs sled block (the weakness), then run the
  // other stations. From the specific phase on, the sled stations sit inside the full sim instead.
  const sledFirst = s.id === "base" || s.id === "build";
  const kb24 = nearestFrom(KB_WEIGHTS, 24);
  const wbMove = real.wb ? "Wall balls" : care ? "KB squat + drive" : "KB thrusters";
  const defs = {
    ski: { name: `Ski Erg, ${rd(1000 * f, 50)}m`, detail: "Hips drive it, long smooth pulls. Race distance is 1000m for a single athlete." },
    push: real.sled
      ? { name: `Sled push, ${rd(50 * f, 5)}m`, detail: "Low hips, flat back, short fast steps. Race distance is 50m." }
      : { name: `Sled drag, forward (belt/harness), ${rd(50 * f, 5)}m`, detail: "Push stand-in. Race distance is 50m. Heavy, short fast steps, drive through the legs." },
    pull: { name: `Sled pull, ${rd(50 * f, 5)}m (rope, hand over hand)`, detail: care ? "Race distance is 50m. Smooth and light-moderate while the shoulder settles." : "Race distance is 50m. Hips low, keep the rope tight." },
    bbj: { name: `Burpee broad jumps, ${rd(80 * f, 10)}m`, detail: "Race distance is 80m. Step-back burpee with a small hop forward if the knees complain." },
    row: real.row
      ? { name: `Row, ${rd(1000 * f, 50)}m`, detail: "Race distance is 1000m. Steady power off the legs." }
      : { name: `KB swings (${kb24}kg), ${rd(100 * f, 10)} reps`, detail: "No rower: heavy swings stand in for the 1000m row." },
    carry: { name: `Farmer's carry, ${rd(200 * f, 50)}m`, detail: "Trap bar or heavy DBs, in 50m lengths. Race distance is 200m." },
    lunge: { name: `Weighted walking lunges, ${rd(100 * f, 25)}m`, detail: "Vest + DBs. Race distance is 100m." },
    wb: { name: `${wbMove}, ${rd(100 * f, 5)} reps`, detail: "Race is 100 reps. Sets of 15-25 with short breaks, even cadence." },
  };
  const order = ["ski", "push", "pull", "bbj", "row", "carry", "lunge", "wb"];
  let chosen;
  if (sledFirst) {
    const pool = ["ski", "bbj", "row", "carry", "lunge"];
    const extras = seededShuffle(pool, week * 31 + 7).slice(0, Math.max(0, n - 1));
    chosen = order.filter((k) => k === "wb" || extras.includes(k));
  } else {
    const pool = ["ski", "pull", "bbj", "row", "carry", "lunge"];
    const extras = seededShuffle(pool, week * 31 + 7).slice(0, Math.max(0, n - 2));
    chosen = order.filter((k) => k === "push" || k === "wb" || extras.includes(k));
  }
  const stations = chosen.map((k) => defs[k]);
  if (sledFirst) {
    const dist = s.id === "base" ? 20 : 25;
    const sets = h2Deload(week) ? 4 : 6;
    stations.unshift(
      { name: `SLED BLOCK FIRST (no runs): ${sets} x ${dist}m ${real.sled ? "sled push" : "forward sled drag"}`, detail: `${real.sled ? "Low hips, flat back, short fast steps." : "Belt or harness, rope to the sled, lean in and drive through the legs."} Heavy enough that ${dist}m takes 25-30s. Rest 60-90s between. Do this while your legs are fresh.` },
      { name: "Sled pull, 4 x 25m (rope, hand over hand)", detail: care ? "Light-moderate load and smooth pulls while the shoulder settles." : "Keep the rope tight, hips low, steady hand over hand." },
    );
  }
  const effort = {
    base: "Run 1km between stations at RPE 6 and treat the stations as practice: smooth transitions, good technique.",
    build: "Run 1km between stations at RPE 7. Keep each station controlled, not maxed.",
    specific: "Race rehearsal: run 1km between stations at race effort (RPE 7-8). Try to keep your last run within 15s of the first.",
    sharpen: "Short and sharp: full race distances on fewer stations. Feel quick and finish fresh.",
  }[s.id];
  const mins = Math.round((chosen.length * 10 + 8 + (sledFirst ? 20 : 0)) / 5) * 5;
  return { dayType: sledFirst ? "Sled Work + Hyrox Sim" : "Hyrox Sim (Single)", mins,
    note: sledFirst ? "Weekend session: heavy sled work first while you're fresh, then the stations and 1km runs. Wall balls are in every week." : "Full single-athlete distances. Sled push and wall balls are in every sim, because those are the two to improve.", warmup,
    sim: { title: sledFirst ? `Sled block + ${chosen.length} stations` : `Hyrox Sim: ${chosen.length} stations`, intro: `${sledFirst ? "Do the sled block first, then " : ""}${effort.charAt(0).toLowerCase() === effort.charAt(0) ? effort : (sledFirst ? effort.charAt(0).toLowerCase() + effort.slice(1) : effort)} Every run is 1km.`, stations } };
}

function buildHyrox2Day(dayKey, week, profile, equipment) {
  const mk = (id, name, eq, sets, reps, weightKg, extra) => ({ id: `${dayKey}-h2-${id}`, name, equipment: eq, sets, reps, weightKg: weightKg ?? null, trackWeight: true, ...(extra || {}) });
  if (dayKey === "mon") return h2MonDay(week, profile, equipment, dynamicWarmup("mon"), mk);
  if (dayKey === "tue") return h2RunDay(week, racePrepWarmup("sat").slice(1, 4), mk);
  if (dayKey === "thu") return h2ThuDay(week, profile, equipment, dynamicWarmup("thu"), mk);
  if (dayKey === "sat") return h2SimSession(week, equipment);
  return null;
}

function buildDaySession(dayKey, week, profile, logs, equipment, template = "default") {
  const phase = getPhase(week);
  const deload = isDeload(week);
  const sets = deload ? Math.max(2, phase.sets - 1) : phase.sets;
  const finishers = weeklyFinisherAssignment(week, equipment);
  const warmup = dynamicWarmup(dayKey);
  const override = logs[wKey(week)]?.days?.[dayKey]?.finisherOverride;
  const finisherFor = (d) => override || finishers[d];

  if (template === "hyrox2") return buildHyrox2Day(dayKey, week, profile, equipment);
  if (template === "raceprep") return buildRacePrepDay(dayKey, week, profile, equipment);

  if (template === "simplesinister" && ["mon", "tue", "thu", "fri"].includes(dayKey)) {
    return buildSimpleSinisterDay(dayKey, week, finisherFor, warmup, equipment);
  }

  const mkMain = (liftKey, name, eq) => {
    if (template !== "default") {
      return buildMainEntries(template, dayKey, liftKey, name, eq, profile, logs, week, sets, phase.repsMain);
    }
    const w = liftKey === "ohp" ? ohpWeight(profile, week) : mainLiftWeight(profile, logs, liftKey, week);
    const note = w == null ? "Set your 1RM in Setup for a weight recommendation" : (liftKey === "ohp" ? "Flat +2.5kg/week progression" : undefined);
    return [{ id: `${dayKey}-${liftKey}`, name, equipment: eq, sets, reps: phase.repsMain, weightKg: w, liftKey, trackWeight: true, note }];
  };
  const mkAcc = (id, name, eq, s, reps, weightKg) => ({ id: `${dayKey}-${id}`, name, equipment: eq, sets: s, reps, weightKg: weightKg ?? null, trackWeight: true });
  const mkCond = (d) => ({ conditioning: condShort(week, finisherFor(d), equipment), conditioningKey: finisherFor(d), conditioningLabel: condLabel(week, finisherFor(d)) });

  if (dayKey === "mon") {
    const dl = mainLiftWeight(profile, logs, "trapDeadlift", week);
    return {
      dayType: "Lower Strength", warmup,
      strength: [
        ...mkMain("squat", "Back Squat", "20kg barbell + plates, squat rack"),
        mkAcc("speedpull", "Trap Bar Deadlift (light, speed pulls)", "25kg trap bar", 3, "5", dl ? roundBar(dl * 0.6) : null),
        mkAcc("stepup", "Weighted step-ups", "vest or dumbbells", 2, "10/leg"),
      ],
      ...mkCond("mon"),
    };
  }
  if (dayKey === "tue") {
    const strength = [
      ...mkMain("swissBench", "Swiss Bar Bench Press (shoulder-friendly grip)", "28kg Swiss bar"),
      mkAcc("pullup", "Weighted pull-ups", "pull-up bar + dip belt", sets, "5-8"),
      mkAcc("dips", "Weighted dips", "dip bar + dip belt", 2, "8-10"),
    ];
    if (equipment?.adjustableBench) {
      strength.push(mkAcc("inclinebench", "Incline DB Bench Press", "adjustable bench + dumbbells", 2, "8-10"));
    }
    return {
      dayType: "Upper Push/Pull", warmup,
      strength,
      ...mkCond("tue"),
    };
  }
  if (dayKey === "thu") {
    return {
      dayType: "Posterior Chain", warmup,
      strength: [
        ...mkMain("trapDeadlift", "Trap Bar Deadlift", "25kg trap bar"),
        mkAcc("rdl", "Single-leg RDL (DB)", "adjustable dumbbells", 3, "8/leg"),
        mkAcc("carry", "Farmer's carry", "trap bar or heavy dumbbells", 2, "40m"),
      ],
      ...mkCond("thu"),
    };
  }
  if (dayKey === "fri") {
    return {
      dayType: "Hybrid + Engine", warmup,
      strength: [
        ...mkMain("ohp", "Standing Overhead Press", "20kg barbell"),
        mkAcc("lunge", "Weighted walking lunges", "vest or dip belt", 3, "12/leg"),
        mkAcc("goblet", "KB goblet squat", `${nearestFrom(KB_WEIGHTS, 20)}kg kettlebell`, 2, "10"),
      ],
      ...mkCond("fri"),
    };
  }
  if (dayKey === "sat") return { dayType: "Hyrox Simulation", warmup, sim: hyroxSimSession(week, equipment) };
  return null;
}

/* =========================================================================
   STORAGE
   ======================================================================= */
async function loadKey(key, fallback) {
  try { const v = localStorage.getItem("mytrainer:" + key); return v != null ? JSON.parse(v) : fallback; } catch { return fallback; }
}
async function saveKey(key, value) {
  try { localStorage.setItem("mytrainer:" + key, JSON.stringify(value)); } catch (e) { console.error("save failed", key, e); }
}

/* =========================================================================
   SOUND
   ======================================================================= */
let _audioCtx = null;
let _keepEl = null;
const _keepReasons = new Set();
// iOS routes Web Audio through the "ambient" session, which the ringer/silent switch mutes, and
// it leaves the context suspended after backgrounding. Two things keep the beeps reliable:
// (1) ask for a "playback" audio session and play a silent looping <audio> while a timer is live,
// (2) never throw the context away (a new one made outside a tap starts muted on iOS) — just
// keep trying to resume it, and make every beep wait for the context to actually be running.
// "Mix with music" (default ON): use the "ambient" session so beeps play over Spotify etc.
// instead of stopping it. Trade-off: ambient sound follows the ring/silent switch.
// Turning it OFF restores the old exclusive "playback" session + silent keep-alive track,
// which beeps even on silent but pauses other apps' music.
function mixWithMusic() {
  try { return localStorage.getItem("mytrainer:mixAudio") !== "false"; } catch (e) { return true; }
}
function setMixWithMusic(on) {
  try { localStorage.setItem("mytrainer:mixAudio", on ? "true" : "false"); } catch (e) {}
  setupAudioSession();
  if (on && _keepEl && !_keepEl.paused) { try { _keepEl.pause(); } catch (e) {} }
}
function setupAudioSession() {
  try { if (navigator.audioSession) navigator.audioSession.type = mixWithMusic() ? "ambient" : "playback"; } catch (e) {}
}
function silentWavUrl() {
  const n = 8000, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
  const w = (o, str) => { for (let i = 0; i < str.length; i++) v.setUint8(o + i, str.charCodeAt(i)); };
  w(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); w(8, "WAVE"); w(12, "fmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  w(36, "data"); v.setUint32(40, n * 2, true);
  return URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
}
// Reason-counted so the interval timer and the rest timer can both ask for it without
// one switching it off under the other. Call with on=true from a tap where you can.
function keepAudioAlive(reason, on) {
  try {
    if (on) _keepReasons.add(reason); else _keepReasons.delete(reason);
    // A playing <audio> element makes iOS treat the page as a media player and interrupt
    // other apps' music, so skip the silent keep-alive track in mix mode.
    if (mixWithMusic()) { if (_keepEl && !_keepEl.paused) _keepEl.pause(); return; }
    if (_keepReasons.size > 0) {
      if (!_keepEl) {
        _keepEl = new Audio(silentWavUrl());
        _keepEl.loop = true;
        _keepEl.setAttribute("playsinline", "");
      }
      if (_keepEl.paused) { const pr = _keepEl.play(); if (pr && pr.catch) pr.catch(() => {}); }
    } else if (_keepEl && !_keepEl.paused) {
      _keepEl.pause();
    }
  } catch (e) {}
}
function getAudioCtx() {
  if (_audioCtx && _audioCtx.state === "closed") _audioCtx = null;
  if (!_audioCtx) {
    setupAudioSession(); // set the session type before the context exists
    try {
      _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      _audioCtx.onstatechange = () => {
        if (_audioCtx && _audioCtx.state !== "running" && _audioCtx.state !== "closed") { try { _audioCtx.resume().catch(() => {}); } catch (e) {} }
      };
    } catch (e) { return null; }
  }
  if (_audioCtx.state !== "running") { try { _audioCtx.resume().catch(() => {}); } catch (e) {} }
  if (!mixWithMusic() && _keepReasons.size > 0 && _keepEl && _keepEl.paused) { const pr = _keepEl.play(); if (pr && pr.catch) pr.catch(() => {}); }
  return _audioCtx;
}
// Call from a real tap (start, resume, "time it"): sets the audio session, resumes the context,
// and plays a one-sample silent buffer, which is the classic iOS unlock.
function primeAudio() {
  setupAudioSession();
  const ctx = getAudioCtx();
  try {
    if (ctx) { const src = ctx.createBufferSource(); src.buffer = ctx.createBuffer(1, 1, 22050); src.connect(ctx.destination); src.start(0); }
  } catch (e) {}
}
function beep(freq = 880, dur = 150, vol = 0.15, type = "sine") {
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const asked = Date.now();
    const play = () => {
      try {
        const t = ctx.currentTime + 0.01;
        const o = ctx.createOscillator(); const g = ctx.createGain();
        o.type = type;
        o.frequency.value = freq; o.connect(g); g.connect(ctx.destination);
        g.gain.setValueAtTime(vol, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur / 1000);
        o.start(t); o.stop(t + dur / 1000 + 0.02);
      } catch (e) {}
    };
    if (ctx.state === "running") play();
    else ctx.resume().then(() => { if (ctx.state === "running" && Date.now() - asked < 2000) play(); }).catch(() => {});
  } catch (e) {}
}
// Short high pip — used for the 3-2-1 countdown cues.
function pip() { beep(1000, 110, 0.34); }
// One metallic "clang" — a fundamental + a quieter overtone, struck together.
function clang(delay, vol) {
  setTimeout(() => {
    beep(880, 480, vol, "triangle");
    beep(1320, 380, vol * 0.55, "triangle");
  }, delay);
}
// Boxing-ring bell — three clangs, used when a timer/phase hits zero.
function bell() { clang(0, 0.45); clang(420, 0.45); clang(840, 0.45); }

/* =========================================================================
   SMALL UI PRIMITIVES
   ======================================================================= */
function Pill({ children, tone = "hazard" }) {
  const bg = tone === "hazard" ? C.hazardDim : tone === "signal" ? C.signalDim : C.lineFaint;
  const fg = tone === "hazard" ? C.hazard : tone === "signal" ? C.signal : C.textDim;
  return <span style={{ background: bg, color: fg, fontFamily: FONT_MONO, fontSize: 15, letterSpacing: 1, padding: "3px 8px", borderRadius: 3, textTransform: "uppercase", fontWeight: 700 }}>{children}</span>;
}
function PlateStack({ level }) {
  const n = Math.max(1, Math.min(5, level));
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 28 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} style={{ width: 6, height: 8 + i * 5, background: i < n ? C.hazard : C.lineFaint, borderRadius: 1 }} />
      ))}
    </div>
  );
}
function fmtTime(totalSec) {
  const s = Math.max(0, Math.round(totalSec));
  const m = Math.floor(s / 60); const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
}
function fmtDuration(totalSec) {
  const s = Math.max(0, Math.round(totalSec));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${r.toString().padStart(2, "0")}`;
  return `${m}:${r.toString().padStart(2, "0")}`;
}
function ordinal(n) {
  const s = ["th", "st", "nd", "rd"], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}
function fmtCompletedDate(iso) {
  const d = new Date(iso);
  const dayName = d.toLocaleDateString("en-GB", { weekday: "long" });
  const month = d.toLocaleDateString("en-GB", { month: "long" });
  return `${dayName} ${ordinal(d.getDate())} ${month}`;
}

/* =========================================================================
   ONBOARDING
   ======================================================================= */
function Onboarding({ onComplete }) {
  const [form, setForm] = useState({ squat: "", swissBench: "", trapDeadlift: "", ohp: "", bodyweight: "", startDate: new Date().toISOString().slice(0, 10) });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const fields = [
    { k: "squat", label: "Back Squat 1RM (kg)", hint: "Squat rack, 20kg barbell" },
    { k: "swissBench", label: "Swiss Bar Bench 1RM (kg)", hint: "Using Swiss bar — easier on your shoulder" },
    { k: "trapDeadlift", label: "Trap Bar Deadlift 1RM (kg)", hint: "25kg trap bar" },
    { k: "ohp", label: "Overhead Press 1RM (kg)", hint: "20kg barbell" },
    { k: "bodyweight", label: "Bodyweight (kg)", hint: "For carries & vest loading reference" },
  ];
  const canSubmit = form.squat && form.swissBench && form.trapDeadlift && form.ohp;
  return (
    <div style={{ maxWidth: 480, margin: "0 auto", padding: "calc(env(safe-area-inset-top) + 40px) 20px 40px" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
        <img src={APP_ICON} alt="My Trainer" style={{ width: 88, height: 88, borderRadius: 20 }} />
      </div>
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontFamily: FONT_MONO, color: C.hazard, fontSize: 16, letterSpacing: 2, marginBottom: 8 }}>SETUP · 01</div>
        <h1 style={{ fontFamily: FONT_DISPLAY, fontSize: 39, color: C.text, margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Load your bar</h1>
        <p style={{ fontFamily: FONT_BODY, color: C.textDim, fontSize: 18, lineHeight: 1.6, marginTop: 10 }}>
          Enter your current best for each lift. The engine calculates every working weight across your whole program, and adjusts as you log sessions.
        </p>
      </div>
      {fields.map((f) => (
        <div key={f.k} style={{ marginBottom: 18 }}>
          <label style={{ fontFamily: FONT_BODY, fontSize: 17, color: C.text, fontWeight: 600, display: "block", marginBottom: 4 }}>{f.label}</label>
          <div style={{ fontFamily: FONT_BODY, fontSize: 16, color: C.textFaint, marginBottom: 6 }}>{f.hint}</div>
          <input type="number" inputMode="decimal" value={form[f.k]} onChange={set(f.k)}
            style={{ width: "100%", background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 6, padding: "12px 14px", color: C.text, fontFamily: FONT_MONO, fontSize: 20, boxSizing: "border-box", outline: "none" }}
            onFocus={(e) => (e.target.style.borderColor = C.hazard)} onBlur={(e) => (e.target.style.borderColor = C.line)} placeholder="0" />
        </div>
      ))}
      <div style={{ marginBottom: 28 }}>
        <label style={{ fontFamily: FONT_BODY, fontSize: 17, color: C.text, fontWeight: 600, display: "block", marginBottom: 4 }}>Program start date</label>
        <input type="date" value={form.startDate} onChange={set("startDate")}
          style={{ width: "100%", background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 6, padding: "12px 14px", color: C.text, fontFamily: FONT_MONO, fontSize: 19, boxSizing: "border-box", outline: "none", colorScheme: "dark" }} />
      </div>
      <button disabled={!canSubmit}
        onClick={() => onComplete({ squat: parseFloat(form.squat), swissBench: parseFloat(form.swissBench), trapDeadlift: parseFloat(form.trapDeadlift), ohp: parseFloat(form.ohp), bodyweight: parseFloat(form.bodyweight) || null, startDate: form.startDate })}
        style={{ width: "100%", padding: "14px", borderRadius: 6, border: "none", background: canSubmit ? C.hazard : C.lineFaint, color: canSubmit ? "#1A1A1A" : C.textFaint, fontFamily: FONT_DISPLAY, fontSize: 20, letterSpacing: 1, textTransform: "uppercase", cursor: canSubmit ? "pointer" : "not-allowed", fontWeight: 600 }}>
        Build my program
      </button>
    </div>
  );
}

/* =========================================================================
   EXERCISE CARD — weight field, last-time reference, circular set tracker
   ======================================================================= */
// Suggests a rest duration: heavier/lower-rep main lifts get longer rest than accessory work.
function recommendRestSeconds(ex) {
  const low = parseInt(String(ex.reps || "8").split(/[-\/]/)[0], 10) || 8;
  if (ex.liftKey) {
    if (low <= 3) return 180;
    if (low <= 5) return 150;
    return 120;
  }
  return low <= 5 ? 90 : 60;
}

function parseTargetReps(reps) {
  const m = String(reps || "").match(/(\d+)(?!.*\d)/);
  return m ? m[1] : "";
}

function ExerciseCard({ ex, week, logs, dayType, onSave }) {
  const wk = wKey(week);
  const existing = logs[wk]?.entries?.[ex.id];
  const last = getLastEntry(logs, ex.id, week);
  const defaultReps = parseTargetReps(ex.reps);
  const carriedReps = () => {
    const base = last?.repsPerSet && last.repsPerSet.length ? last.repsPerSet : [];
    return Array(ex.sets).fill("").map((_, i) => base[i] ?? "");
  };

  const [weight, setWeight] = useState(existing?.weight ?? ex.weightKg ?? last?.weight ?? "");
  const [rpe, setRpe] = useState(existing?.rpe ?? "");
  const [done, setDone] = useState(existing?.setsCompleted ?? Array(ex.sets).fill(false));
  const [repsPerSet, setRepsPerSet] = useState(existing?.repsPerSet ?? carriedReps());
  const [showScale, setShowScale] = useState(false);
  const [restRemaining, setRestRemaining] = useState(null);

  useEffect(() => {
    if (restRemaining == null) { keepAudioAlive("rest", false); return; }
    getAudioCtx(); // keep trying to resume if the context got suspended mid-rest
    keepAudioAlive("rest", true);
    if (restRemaining <= 0) { bell(); keepAudioAlive("rest", false); setRestRemaining(null); return; }
    if (restRemaining <= 3) pip();
    const id = setTimeout(() => setRestRemaining((r) => (r == null ? null : r - 1)), 1000);
    return () => clearTimeout(id);
  }, [restRemaining]);

  useEffect(() => {
    // reset local state when navigating to a different week/exercise
    setWeight(existing?.weight ?? ex.weightKg ?? last?.weight ?? "");
    setRpe(existing?.rpe ?? "");
    setDone(existing?.setsCompleted ?? Array(ex.sets).fill(false));
    setRepsPerSet(existing?.repsPerSet ?? carriedReps());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ex.id, week]);

  const persist = (nextDone, nextWeight, nextRpe, nextReps) => {
    onSave(ex.id, {
      name: ex.name, liftKey: ex.liftKey || null, dayType,
      weight: parseFloat(nextWeight) || null,
      rpe: parseFloat(nextRpe) || null,
      setsCompleted: nextDone, totalSets: ex.sets,
      repsPerSet: nextReps, date: new Date().toISOString(),
    });
  };

  const toggleSet = (i) => {
    const wasDone = done[i];
    const next = [...done]; next[i] = !next[i]; setDone(next);
    let nextReps = repsPerSet;
    if (!wasDone && next[i] && !repsPerSet[i]) {
      nextReps = [...repsPerSet]; nextReps[i] = defaultReps; setRepsPerSet(nextReps);
    }
    persist(next, weight, rpe, nextReps);
    if (!wasDone && next[i] && next.filter(Boolean).length < ex.sets) {
      primeAudio(); setRestRemaining(recommendRestSeconds(ex));
    } else if (wasDone) {
      setRestRemaining(null); // un-checking a set cancels any running rest
    }
  };
  const setReps = (i, val) => {
    const next = [...repsPerSet]; next[i] = val; setRepsPerSet(next);
    persist(done, weight, rpe, next);
  };
  const completedCount = done.filter(Boolean).length;

  return (
    <div style={{ background: C.bgCard, border: `1px solid ${completedCount === ex.sets ? C.hazardDim : C.line}`, borderRadius: 8, padding: 14, marginBottom: 10 }}>
      <div style={{ fontFamily: FONT_BODY, fontWeight: 600, color: C.text, fontSize: 19 }}>{ex.name}</div>
      {ex.equipment && <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, marginTop: 2 }}>{ex.equipment}</div>}
      <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: C.textDim, marginTop: 6 }}>
        {ex.sets} × {ex.reps} {ex.weightKg != null ? `— target ${fmtKg(ex.weightKg)}kg` : ""}
      </div>
      {ex.note && <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: C.signal, marginTop: 4 }}>{ex.note}</div>}
      <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, marginTop: 4 }}>
        Last time: {last ? `${fmtKg(last.weight)}kg (week ${last.week})` : "—"}
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.textFaint, marginBottom: 3 }}>WEIGHT (KG)</div>
          <input type="number" value={weight}
            onChange={(e) => setWeight(e.target.value)}
            onBlur={() => persist(done, weight, rpe, repsPerSet)}
            style={{ width: "100%", background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 5, padding: "8px 10px", color: C.text, fontFamily: FONT_MONO, fontSize: 18, boxSizing: "border-box", outline: "none" }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 3 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.textFaint }}>RPE (1-10)</div>
            <button onClick={() => setShowScale((s) => !s)} style={{ background: "none", border: "none", padding: 0, cursor: "pointer", display: "flex", alignItems: "center" }}>
              <HelpCircle size={12} color={showScale ? C.hazard : C.textFaint} />
            </button>
          </div>
          <input type="number" min="1" max="10" value={rpe}
            onChange={(e) => setRpe(e.target.value)}
            onBlur={() => persist(done, weight, rpe, repsPerSet)}
            style={{ width: "100%", background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 5, padding: "8px 10px", color: C.text, fontFamily: FONT_MONO, fontSize: 18, boxSizing: "border-box", outline: "none" }} />
        </div>
      </div>

      {showScale && (
        <div style={{ background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 6, padding: "10px 12px", marginTop: 8 }}>
          {RPE_SCALE.map((r) => (
            <div key={r.v} style={{ display: "flex", gap: 8, padding: "3px 0" }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.hazard, fontWeight: 700, width: 24, flexShrink: 0 }}>{r.v}</span>
              <span style={{ fontFamily: FONT_BODY, fontSize: 15.5, color: C.textDim, lineHeight: 1.4 }}>{r.d}</span>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: 12 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.textFaint, marginBottom: 6 }}>SETS · {completedCount}/{ex.sets} DONE</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {done.map((d, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <button onClick={() => toggleSet(i)} style={{
                width: 34, height: 34, borderRadius: "50%", border: `2px solid ${d ? C.hazard : C.line}`,
                background: d ? C.hazard : "transparent", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: FONT_MONO, fontSize: 17, color: d ? "#1A1A1A" : C.textDim, fontWeight: 700,
              }}>{i + 1}</button>
              <input type="number" value={repsPerSet[i]} onChange={(e) => setReps(i, e.target.value)} placeholder={defaultReps}
                title="Reps completed"
                style={{ width: 34, textAlign: "center", background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 4, padding: "3px 0", color: C.textDim, fontFamily: FONT_MONO, fontSize: 13, outline: "none" }} />
            </div>
          ))}
        </div>
      </div>

      {restRemaining != null && (
        <div style={{ background: C.signalDim, border: `1px solid ${C.signal}`, borderRadius: 8, padding: 12, marginTop: 12, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.signal, letterSpacing: 1 }}>REST</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontSize: 32, color: C.text }}>{fmtTime(restRemaining)}</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setRestRemaining((r) => (r || 0) + 30)} style={{ background: C.bgCard, border: `1px solid ${C.line}`, borderRadius: 6, padding: "8px 12px", color: C.text, fontFamily: FONT_MONO, fontSize: 15, cursor: "pointer" }}>+30s</button>
            <button onClick={() => setRestRemaining(null)} style={{ background: "none", border: `1px solid ${C.line}`, borderRadius: 6, padding: "8px 12px", color: C.textDim, fontFamily: FONT_MONO, fontSize: 15, cursor: "pointer" }}>Skip</button>
          </div>
        </div>
      )}
    </div>
  );
}

function SimBlock({ sim }) {
  return (
    <div>
      <div style={{ background: C.signalDim, border: `1px solid ${C.signal}`, borderRadius: 8, padding: 14, marginBottom: 12 }}>
        <div style={{ fontFamily: FONT_DISPLAY, color: C.signal, fontSize: 20, textTransform: "uppercase", letterSpacing: 0.5 }}>{sim.title}</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 17, color: C.text, marginTop: 6, lineHeight: 1.5 }}>{sim.intro}</div>
      </div>
      {sim.stations.map((s, i) => (
        <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 0", borderBottom: `1px solid ${C.lineFaint}` }}>
          <div style={{ fontFamily: FONT_MONO, color: C.textFaint, fontSize: 16, width: 20 }}>{i + 1}</div>
          <div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 600, color: C.text, fontSize: 18 }}>{s.name}</div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 16, color: C.textDim, marginTop: 2 }}>{s.detail}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   TIMER TAB — AMRAP / For Time / EMOM / Tabata / Mix
   ======================================================================= */
const TIMER_MODES = [
  { id: "amrap", label: "AMRAP" },
  { id: "fortime", label: "For Time" },
  { id: "emom", label: "EMOM" },
  { id: "tabata", label: "Tabata" },
  { id: "mix", label: "Mix Timer" },
];

function buildPhases(cfg) {
  if (cfg.mode === "amrap") return [{ label: "AMRAP", seconds: cfg.amrapMinutes * 60, kind: "work" }];
  if (cfg.mode === "emom") return Array.from({ length: cfg.emomRounds }, (_, i) => ({ label: `Round ${i + 1}/${cfg.emomRounds}`, seconds: cfg.emomIntervalSec, kind: "work" }));
  if (cfg.mode === "tabata") {
    const phases = [];
    for (let r = 1; r <= cfg.tabataRounds; r++) {
      phases.push({ label: `Work ${r}/${cfg.tabataRounds}`, seconds: cfg.tabataWorkSec, kind: "work" });
      phases.push({ label: `Rest ${r}/${cfg.tabataRounds}`, seconds: cfg.tabataRestSec, kind: "rest" });
    }
    return phases;
  }
  if (cfg.mode === "mix") {
    const phases = [];
    for (let r = 1; r <= cfg.mixRounds; r++) {
      cfg.mixIntervals.forEach((iv) => phases.push({ label: `${iv.label} (R${r}/${cfg.mixRounds})`, seconds: iv.seconds, kind: "work" }));
    }
    return phases;
  }
  return [];
}

function useTimerEngine() {
  const [cfg, setCfg] = useState({
    mode: "amrap", amrapMinutes: 12,
    emomIntervalSec: 60, emomRounds: 10,
    tabataWorkSec: 20, tabataRestSec: 10, tabataRounds: 8,
    mixRounds: 1, mixIntervals: [{ label: "Work", seconds: 40 }, { label: "Rest", seconds: 20 }],
    forTimeCapMinutes: 0, // 0 = no cap
  });
  const [running, setRunning] = useState(false);
  const [preCounting, setPreCounting] = useState(false);
  const [preRemaining, setPreRemaining] = useState(10);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [phaseRemaining, setPhaseRemaining] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [rounds, setRounds] = useState(0);
  const [reps, setReps] = useState(0);
  const [finished, setFinished] = useState(false);
  const phasesRef = useRef([]);

  const actuallyStart = () => {
    if (cfg.mode === "fortime") {
      setElapsed(0); setFinished(false); setRunning(true); bell(); return;
    }
    const phases = buildPhases(cfg);
    phasesRef.current = phases;
    setPhaseIdx(0);
    setPhaseRemaining(phases[0]?.seconds || 0);
    setElapsed(0); setRounds(0); setFinished(false); setRunning(true);
    bell();
  };

  // Public start(): kicks off a 10-second "get ready" countdown with 3-2-1 pips,
  // then hands off to actuallyStart() once it hits zero.
  const start = () => {
    primeAudio(); keepAudioAlive("timer", true); // unlock audio inside this user-gesture tap
    setPreRemaining(10);
    setPreCounting(true);
  };
  const skipPreCountdown = () => { primeAudio(); keepAudioAlive("timer", true); setPreCounting(false); actuallyStart(); };
  const pause = () => {
    // For Time has no fixed end — stopping it IS "the timer ending", so confirm with a bell.
    if (cfg.mode === "fortime") bell();
    setRunning(false);
  };
  const resume = () => { primeAudio(); keepAudioAlive("timer", true); setRunning(true); };
  const reset = () => {
    setRunning(false); setPreCounting(false); setFinished(false); setElapsed(0); setRounds(0); setReps(0); setPhaseIdx(0);
    setPhaseRemaining((buildPhases(cfg)[0] || {}).seconds || 0);
  };

  // Release the silent keep-alive audio once nothing is running.
  useEffect(() => { if (!running && !preCounting) keepAudioAlive("timer", false); }, [running, preCounting]);

  // Pre-start countdown ticker
  useEffect(() => {
    if (!preCounting) return;
    if (preRemaining <= 0) { setPreCounting(false); actuallyStart(); return; }
    if (preRemaining <= 3) pip();
    const id = setTimeout(() => setPreRemaining((r) => r - 1), 1000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preCounting, preRemaining]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      getAudioCtx(); // re-check/resume every tick — self-heals if the context got suspended mid-session
      if (cfg.mode === "fortime") {
        setElapsed((e) => {
          const next = e + 1;
          const cap = cfg.forTimeCapMinutes > 0 ? cfg.forTimeCapMinutes * 60 : null;
          if (cap != null) {
            const remaining = cap - next;
            if (remaining > 0 && remaining <= 3) pip();
            if (remaining <= 0) { setRunning(false); setFinished(true); bell(); }
          }
          return next;
        });
        return;
      }
      setPhaseRemaining((r) => {
        if (r <= 1) {
          const phases = phasesRef.current;
          const nextIdx = phaseIdx + 1;
          bell();
          if (nextIdx >= phases.length) {
            setRunning(false); setFinished(true);
            return 0;
          }
          setPhaseIdx(nextIdx);
          return phases[nextIdx].seconds;
        }
        if (r <= 4) pip();
        return r - 1;
      });
      setElapsed((e) => e + 1);
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, phaseIdx, cfg.mode]);

  const phases = cfg.mode === "fortime" ? [] : buildPhases(cfg);
  const currentPhase = phases[phaseIdx];

  return { cfg, setCfg, running, start, skipPreCountdown, pause, resume, reset, preCounting, preRemaining, phaseIdx, phaseRemaining, elapsed, rounds, setRounds, reps, setReps, finished, phases, currentPhase };
}

function MiniTimerBar({ engine, onOpen, sticky = true }) {
  const { cfg, running, elapsed, phaseRemaining, currentPhase, finished } = engine;
  if (!running && !finished) return null;
  const display = cfg.mode === "fortime" ? fmtTime(elapsed) : fmtTime(phaseRemaining);
  return (
    <button onClick={onOpen} style={{
      width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
      background: finished ? C.hazardDim : C.signalDim, border: `1px solid ${finished ? C.hazard : C.signal}`,
      borderRadius: 8, padding: "10px 14px", marginBottom: 14, cursor: "pointer",
      ...(sticky ? { position: "sticky", top: "calc(env(safe-area-inset-top) + 8px)", zIndex: 15, boxShadow: "0 4px 12px rgba(0,0,0,0.4)" } : {}),
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <TimerIcon size={16} color={finished ? C.hazard : C.signal} />
        <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: C.text, letterSpacing: 0.5 }}>
          {TIMER_MODES.find((m) => m.id === cfg.mode)?.label}{currentPhase ? ` · ${currentPhase.label}` : ""}{finished ? " · DONE" : ""}
        </span>
      </div>
      <span style={{ fontFamily: FONT_MONO, fontSize: 22, color: C.text, fontWeight: 700 }}>{display}</span>
    </button>
  );
}

function TimerTab({ engine, onLogResult, context, onClearContext }) {
  const { cfg, setCfg, running, start, skipPreCountdown, pause, resume, reset, preCounting, preRemaining, phaseRemaining, elapsed, rounds, setRounds, reps, setReps, finished, currentPhase } = engine;
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (context?.title) setLabel(context.title);
  }, [context]);

  const numInput = (val, onChange, w = 70) => (
    <input type="number" value={val} onChange={(e) => onChange(parseInt(e.target.value) || 0)}
      style={{ width: w, background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 5, padding: "8px 10px", color: C.text, fontFamily: FONT_MONO, fontSize: 18, textAlign: "center", outline: "none" }} />
  );

  const saveResult = () => {
    const parts = [fmtTime(elapsed)];
    if (rounds > 0) parts.push(`${rounds} rounds`);
    if (reps > 0) parts.push(`${reps} reps`);
    const result = cfg.mode === "amrap" && rounds > 0 ? `${rounds} rounds in ${fmtTime(cfg.amrapMinutes * 60)}` : parts.join(" · ");
    onLogResult({ mode: cfg.mode, label: label || TIMER_MODES.find((m) => m.id === cfg.mode)?.label, result, elapsedSeconds: elapsed, rounds, reps, date: new Date().toISOString() });
    setLabel("");
    reset();
  };

  const isIdle = !running && elapsed === 0 && !finished;

  const ContextCard = context ? (
    <div style={{ background: C.signalDim, border: `1px solid ${C.signal}`, borderRadius: 10, padding: 14, marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
        <div style={{ fontFamily: FONT_DISPLAY, color: C.signal, fontSize: 18, textTransform: "uppercase" }}>{context.title}</div>
        <button onClick={onClearContext} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}><Trash2 size={14} color={C.textFaint} /></button>
      </div>
      {(context.items || []).map((it, i) => (
        <div key={i} style={{ padding: "6px 0", borderTop: i > 0 ? `1px solid ${C.lineFaint}` : "none" }}>
          <div style={{ fontFamily: FONT_BODY, fontWeight: 600, color: C.text, fontSize: 16 }}>{it.name}</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: C.textDim, marginTop: 1 }}>{it.detail}</div>
        </div>
      ))}
    </div>
  ) : null;

  if (preCounting) {
    return (
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "calc(env(safe-area-inset-top) + 36px) 16px 100px", textAlign: "center" }}>
        <div style={{ fontFamily: FONT_MONO, color: C.signal, fontSize: 16, letterSpacing: 2, marginBottom: 10 }}>GET READY</div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 124, color: C.text, lineHeight: 1 }}>{preRemaining}</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 17, color: C.textDim, marginTop: 12 }}>{TIMER_MODES.find((m) => m.id === cfg.mode)?.label} starts in a few seconds…</div>
        <button onClick={skipPreCountdown} style={{ marginTop: 28, background: "none", border: `1px solid ${C.line}`, borderRadius: 8, padding: "10px 22px", color: C.textDim, fontFamily: FONT_DISPLAY, fontSize: 17, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>Skip</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "calc(env(safe-area-inset-top) + 36px) 16px 100px" }}>
      <div style={{ fontFamily: FONT_MONO, color: C.hazard, fontSize: 16, letterSpacing: 2, marginBottom: 4 }}>TIMER</div>
      <h1 style={{ fontFamily: FONT_DISPLAY, fontSize: 33, color: C.text, margin: "0 0 16px", textTransform: "uppercase" }}>Work the clock</h1>

      {ContextCard}

      <div style={{ display: "flex", gap: 6, marginBottom: 18, flexWrap: "wrap" }}>
        {TIMER_MODES.map((m) => (
          <button key={m.id} disabled={running} onClick={() => { setCfg((c) => ({ ...c, mode: m.id })); reset(); }}
            style={{
              padding: "8px 12px", borderRadius: 6, border: `1px solid ${cfg.mode === m.id ? C.hazard : C.line}`,
              background: cfg.mode === m.id ? C.hazardDim : C.bgCard, color: cfg.mode === m.id ? C.hazard : C.textDim,
              fontFamily: FONT_MONO, fontSize: 16, letterSpacing: 0.5, cursor: running ? "default" : "pointer", opacity: running ? 0.6 : 1,
            }}>{m.label}</button>
        ))}
      </div>

      {isIdle && (
        <div style={{ background: C.bgCard, border: `1px solid ${C.line}`, borderRadius: 10, padding: 16, marginBottom: 18 }}>
          {cfg.mode === "amrap" && (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontFamily: FONT_BODY, fontSize: 17, color: C.textDim }}>Minutes</span>
              {numInput(cfg.amrapMinutes, (v) => setCfg((c) => ({ ...c, amrapMinutes: v })))}
            </div>
          )}
          {cfg.mode === "fortime" && (
            <div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 17, color: C.textDim, marginBottom: 12 }}>Stopwatch counts up from zero. Stop it when you finish the work — great for benchmark Hyrox-style pieces.</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontFamily: FONT_BODY, fontSize: 17, color: C.textDim }}>Time cap (optional)</span>
                {numInput(cfg.forTimeCapMinutes, (v) => setCfg((c) => ({ ...c, forTimeCapMinutes: v })))}
                <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint }}>min, 0 = no cap</span>
              </div>
            </div>
          )}
          {cfg.mode === "emom" && (
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <div><div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, marginBottom: 4 }}>SECONDS/ROUND</div>{numInput(cfg.emomIntervalSec, (v) => setCfg((c) => ({ ...c, emomIntervalSec: v })))}</div>
              <div><div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, marginBottom: 4 }}>ROUNDS</div>{numInput(cfg.emomRounds, (v) => setCfg((c) => ({ ...c, emomRounds: v })))}</div>
            </div>
          )}
          {cfg.mode === "tabata" && (
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <div><div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, marginBottom: 4 }}>WORK (S)</div>{numInput(cfg.tabataWorkSec, (v) => setCfg((c) => ({ ...c, tabataWorkSec: v })))}</div>
              <div><div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, marginBottom: 4 }}>REST (S)</div>{numInput(cfg.tabataRestSec, (v) => setCfg((c) => ({ ...c, tabataRestSec: v })))}</div>
              <div><div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, marginBottom: 4 }}>ROUNDS</div>{numInput(cfg.tabataRounds, (v) => setCfg((c) => ({ ...c, tabataRounds: v })))}</div>
            </div>
          )}
          {cfg.mode === "mix" && (
            <div>
              {cfg.mixIntervals.map((iv, i) => (
                <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                  <input value={iv.label} onChange={(e) => { const arr = [...cfg.mixIntervals]; arr[i] = { ...iv, label: e.target.value }; setCfg((c) => ({ ...c, mixIntervals: arr })); }}
                    placeholder="Label" style={{ flex: 1, background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 5, padding: "8px 10px", color: C.text, fontFamily: FONT_BODY, fontSize: 17, outline: "none" }} />
                  {numInput(iv.seconds, (v) => { const arr = [...cfg.mixIntervals]; arr[i] = { ...iv, seconds: v }; setCfg((c) => ({ ...c, mixIntervals: arr })); })}
                  <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint }}>sec</span>
                  <button onClick={() => setCfg((c) => ({ ...c, mixIntervals: c.mixIntervals.filter((_, idx) => idx !== i) }))} style={{ background: "none", border: "none", cursor: "pointer" }}><Trash2 size={15} color={C.textFaint} /></button>
                </div>
              ))}
              <button onClick={() => setCfg((c) => ({ ...c, mixIntervals: [...c.mixIntervals, { label: "Interval", seconds: 30 }] }))}
                style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: `1px dashed ${C.line}`, borderRadius: 6, padding: "6px 10px", color: C.textDim, fontFamily: FONT_MONO, fontSize: 16, cursor: "pointer", marginTop: 4 }}>
                <Plus size={13} /> Add interval
              </button>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12 }}>
                <span style={{ fontFamily: FONT_BODY, fontSize: 17, color: C.textDim }}>Repeat sequence</span>
                {numInput(cfg.mixRounds, (v) => setCfg((c) => ({ ...c, mixRounds: v })), 50)}
                <span style={{ fontFamily: FONT_BODY, fontSize: 17, color: C.textDim }}>times</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* big display */}
      <div style={{ textAlign: "center", padding: "24px 0" }}>
        {currentPhase && cfg.mode !== "fortime" && (
          <div style={{ fontFamily: FONT_MONO, color: currentPhase.kind === "rest" ? C.signal : C.hazard, fontSize: 17, letterSpacing: 2, marginBottom: 6 }}>{currentPhase.label.toUpperCase()}</div>
        )}
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 84, color: C.text, letterSpacing: 1 }}>
          {cfg.mode === "fortime" ? fmtTime(elapsed) : fmtTime(phaseRemaining)}
        </div>
        {finished && <div style={{ fontFamily: FONT_MONO, color: C.hazard, fontSize: 18, letterSpacing: 1, marginTop: 6 }}>FINISHED</div>}

        {(running || elapsed > 0) && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginTop: 20 }}>
            <button onClick={() => setRounds((r) => Math.max(0, r - 1))} style={{ width: 48, height: 48, borderRadius: "50%", border: `1px solid ${C.line}`, background: C.bgCard, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Minus size={20} color={C.text} /></button>
            <div style={{ fontFamily: FONT_MONO, color: C.text, fontSize: 26, minWidth: 80, textAlign: "center" }}>{rounds} <span style={{ fontSize: 15, color: C.textFaint }}>ROUNDS</span></div>
            <button onClick={() => setRounds((r) => r + 1)} style={{ width: 48, height: 48, borderRadius: "50%", border: `1px solid ${C.line}`, background: C.bgCard, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Plus size={20} color={C.text} /></button>
          </div>
        )}
        {(running || elapsed > 0) && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginTop: 16 }}>
            <button onClick={() => setReps((r) => Math.max(0, r - 1))} style={{ width: 48, height: 48, borderRadius: "50%", border: `1px solid ${C.line}`, background: C.bgCard, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Minus size={20} color={C.text} /></button>
            <div style={{ fontFamily: FONT_MONO, color: C.text, fontSize: 26, minWidth: 80, textAlign: "center" }}>{reps} <span style={{ fontSize: 15, color: C.textFaint }}>REPS</span></div>
            <button onClick={() => setReps((r) => r + 1)} style={{ width: 48, height: 48, borderRadius: "50%", border: `1px solid ${C.line}`, background: C.bgCard, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Plus size={20} color={C.text} /></button>
          </div>
        )}
      </div>

      <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 20 }}>
        {!running && !finished && (
          <button onClick={start} style={{ display: "flex", alignItems: "center", gap: 6, background: C.hazard, border: "none", borderRadius: 8, padding: "12px 24px", color: "#1A1A1A", fontFamily: FONT_DISPLAY, fontSize: 19, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}><Play size={16} /> Start</button>
        )}
        {running && (
          <button onClick={pause} style={{ display: "flex", alignItems: "center", gap: 6, background: C.bgCard, border: `1px solid ${C.line}`, borderRadius: 8, padding: "12px 24px", color: C.text, fontFamily: FONT_DISPLAY, fontSize: 19, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}><Pause size={16} /> {cfg.mode === "fortime" ? "Stop" : "Pause"}</button>
        )}
        {!running && elapsed > 0 && !finished && (
          <button onClick={resume} style={{ display: "flex", alignItems: "center", gap: 6, background: C.hazard, border: "none", borderRadius: 8, padding: "12px 24px", color: "#1A1A1A", fontFamily: FONT_DISPLAY, fontSize: 19, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}><Play size={16} /> Resume</button>
        )}
        {(elapsed > 0 || finished) && (
          <button onClick={reset} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: `1px solid ${C.line}`, borderRadius: 8, padding: "12px 18px", color: C.textDim, fontFamily: FONT_DISPLAY, fontSize: 19, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}><RotateCcw size={16} /></button>
        )}
      </div>

      {(elapsed > 0 || finished) && (
        <div style={{ background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 10, padding: 14 }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, marginBottom: 8 }}>SAVE THIS RESULT TO YOUR LOG</div>
          <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="e.g. Saturday Hyrox sim, Ski Erg finisher…"
            style={{ width: "100%", background: C.bgCard, border: `1px solid ${C.line}`, borderRadius: 6, padding: "10px 12px", color: C.text, fontFamily: FONT_BODY, fontSize: 17, boxSizing: "border-box", outline: "none", marginBottom: 10 }} />
          <button onClick={saveResult} style={{ width: "100%", background: C.hazard, border: "none", borderRadius: 6, padding: "10px", color: "#1A1A1A", fontFamily: FONT_DISPLAY, fontSize: 18, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>Save to log</button>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   CALENDAR VIEW
   ======================================================================= */
function CalendarView({ completedDays }) {
  const [monthDate, setMonthDate] = useState(() => {
    if (completedDays.length) return new Date(completedDays[completedDays.length - 1].completedAt);
    return new Date();
  });
  const byDateKey = useMemo(() => {
    const map = {};
    completedDays.forEach((d) => {
      const key = new Date(d.completedAt).toDateString();
      if (!map[key]) map[key] = [];
      map[key].push(d);
    });
    return map;
  }, [completedDays]);

  const year = monthDate.getFullYear(), month = monthDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  const monthLabel = monthDate.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const today = new Date();

  return (
    <div style={{ background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 10, padding: 14, marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <button onClick={() => setMonthDate(new Date(year, month - 1, 1))} style={{ background: C.bgCard, border: `1px solid ${C.line}`, borderRadius: 6, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><ChevronLeft size={14} color={C.text} /></button>
        <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: C.text, letterSpacing: 1 }}>{monthLabel.toUpperCase()}</div>
        <button onClick={() => setMonthDate(new Date(year, month + 1, 1))} style={{ background: C.bgCard, border: `1px solid ${C.line}`, borderRadius: 6, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><ChevronRight size={14} color={C.text} /></button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 4 }}>
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <div key={i} style={{ textAlign: "center", fontFamily: FONT_MONO, fontSize: 14, color: C.textFaint }}>{d}</div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
        {cells.map((d, i) => {
          if (!d) return <div key={i} />;
          const dateObj = new Date(year, month, d);
          const key = dateObj.toDateString();
          const dayEntries = byDateKey[key];
          const isToday = dateObj.toDateString() === today.toDateString();
          return (
            <div key={i} title={dayEntries ? dayEntries.map((e) => e.dayType).join(", ") : undefined}
              style={{ aspectRatio: "1", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 6, background: dayEntries ? C.hazardDim : "transparent", border: isToday ? `1px solid ${C.signal}` : "1px solid transparent" }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: dayEntries ? C.hazard : C.textDim, fontWeight: dayEntries ? 700 : 400 }}>{d}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   RUN LOG — distance, time, RPE and date for the hyrox2 run day, kept in
   its own `runLogs` list (not inside `logs`), so runs survive a new block.
   One run: { id, date: "YYYY-MM-DD", week, dayKey, blockStart, runType,
   label, distanceKm, seconds, rpe, createdAt, updatedAt }.
   Pace is never stored: it's worked out from distance and time.
   ======================================================================= */
const RUN_TYPES = [
  { id: "easy", label: "Easy" },
  { id: "tempo", label: "Tempo" },
  { id: "repeats", label: "Repeats" },
  { id: "long", label: "Long" },
  { id: "racepace", label: "Race pace" },
];
const RUN_TYPE_COLORS = { easy: C.good, tempo: C.hazard, repeats: C.signal, long: "#C79A4F", racepace: "#B58AD0" };
// These sessions include a warm-up and cool-down, so their pace is an average over the whole session.
const RUN_AVG_TYPES = ["repeats", "tempo", "racepace"];
function runTypeLabel(id) { return RUN_TYPES.find((t) => t.id === id)?.label || "Run"; }
function runPaceNote(runType) { return RUN_AVG_TYPES.includes(runType) ? "avg, whole session" : ""; }
function todayStr() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
// Reads "YYYY-MM-DD" as a local calendar day. (new Date("2026-12-15") means UTC midnight, which can show as the day before.)
function parseDay(str) { const [y, m, d] = String(str).split("-").map(Number); return new Date(y, (m || 1) - 1, d || 1); }
function fmtRunDate(str, opts) { return str ? parseDay(str).toLocaleDateString(undefined, opts || { day: "numeric", month: "short", year: "numeric" }) : ""; }
function runPaceSec(run) { return run && run.distanceKm > 0 && run.seconds > 0 ? run.seconds / run.distanceKm : null; }
function fmtPace(sec) { if (sec == null || !isFinite(sec)) return "—"; const t = Math.round(sec); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; }
function fmtRunTime(sec) { const t = Math.round(sec || 0); const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60; return h ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}` : `${m}:${String(s).padStart(2, "0")}`; }
function fmtKm(km) { return (Math.round(km * 100) / 100).toString(); }
// Oldest first, by the day you ran (not the day you typed it in).
function compareRuns(a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : String(a.createdAt || "").localeCompare(String(b.createdAt || "")); }
// The most recent run of the same type that happened before `current`.
function findPrevRun(runLogs, current) {
  return (runLogs || []).filter((r) => r.id !== current.id && r.runType === current.runType && compareRuns(r, current) < 0).sort(compareRuns).pop() || null;
}

function RunLogBox({ session, week, dayKey, blockStart, runLogs, onSave, onRemove }) {
  // One run per run day: matched on block + week + day, so "week 3" of an old block never mixes in.
  const existing = (runLogs || []).find((r) => r.week === week && r.dayKey === dayKey && (r.blockStart || null) === (blockStart || null)) || null;
  const fromRun = (r) => ({
    km: r ? fmtKm(r.distanceKm) : "",
    min: r ? String(Math.floor(r.seconds / 60)) : "",
    sec: r ? String(r.seconds % 60).padStart(2, "0") : "",
    rpe: r?.rpe != null ? String(r.rpe) : "",
    date: r?.date || todayStr(),
  });
  const [form, setForm] = useState(() => fromRun(existing));
  const [showScale, setShowScale] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { setForm(fromRun(existing)); setError(""); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [existing?.id, existing?.updatedAt, week, dayKey]);

  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setError(""); };
  const runType = existing?.runType || session.runType;
  const km = parseFloat(String(form.km).replace(",", "."));
  const mins = parseInt(form.min, 10) || 0;
  const secs = parseInt(form.sec, 10) || 0;
  const seconds = mins * 60 + secs;
  const validKm = km > 0 && km <= 100;
  const livePace = validKm && seconds > 0 && secs < 60 ? seconds / km : null;
  const paceNote = runPaceNote(runType);
  const saved = fromRun(existing);
  const dirty = !existing || ["km", "min", "sec", "rpe", "date"].some((k) => String(form[k]) !== String(saved[k]));

  const prev = findPrevRun(runLogs, { id: existing?.id, runType, date: form.date || todayStr(), createdAt: existing?.createdAt || new Date().toISOString() });
  const prevPace = runPaceSec(prev);
  const diff = livePace != null && prevPace != null ? Math.round(livePace - prevPace) : null;

  const save = () => {
    const rpe = form.rpe === "" ? null : parseFloat(form.rpe);
    if (!validKm) return setError("Enter your distance in km, for example 5 or 5.2.");
    if (secs > 59) return setError("Seconds must be between 0 and 59.");
    if (seconds <= 0) return setError("Enter your time in minutes and seconds.");
    if (rpe != null && !(rpe >= 1 && rpe <= 10)) return setError("RPE must be between 1 and 10.");
    if (!form.date) return setError("Pick the date you ran.");
    if (form.date > todayStr()) return setError("That date is in the future.");
    const now = new Date().toISOString();
    onSave({
      id: existing?.id || `run-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      date: form.date, week, dayKey, blockStart: blockStart || null,
      runType, label: existing?.label || session.dayType,
      distanceKm: Math.round(km * 100) / 100, seconds, rpe,
      createdAt: existing?.createdAt || now, updatedAt: now,
    });
  };
  const clear = () => {
    if (!existing || !window.confirm("Clear this run? Its distance, time and RPE will be removed.")) return;
    onRemove(existing.id);
  };

  const label = { fontFamily: FONT_MONO, fontSize: 14, color: C.textFaint, marginBottom: 3 };
  const inp = { width: "100%", background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 5, padding: "8px 10px", color: C.text, fontFamily: FONT_MONO, fontSize: 18, boxSizing: "border-box", outline: "none", minHeight: 44 };

  return (
    <div style={{ background: C.bgCard, border: `1px solid ${existing ? C.signal : C.line}`, borderRadius: 8, padding: 14, margin: "10px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.signal, letterSpacing: 1 }}>LOG YOUR RUN</div>
        {existing && !dirty && <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.good, display: "flex", alignItems: "center", gap: 4 }}><CheckCircle2 size={13} /> Saved</div>}
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <div style={{ flex: 1 }}>
          <div style={label}>DISTANCE (KM)</div>
          <input type="text" inputMode="decimal" placeholder="e.g. 5" value={form.km} onChange={set("km")} style={inp} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 3 }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.textFaint }}>RPE (1-10)</div>
            <button onClick={() => setShowScale((s) => !s)} style={{ background: "none", border: "none", padding: 0, cursor: "pointer", display: "flex", alignItems: "center" }}>
              <HelpCircle size={12} color={showScale ? C.hazard : C.textFaint} />
            </button>
          </div>
          <input type="text" inputMode="decimal" placeholder="e.g. 6" value={form.rpe} onChange={set("rpe")} style={inp} />
        </div>
      </div>
      {showScale && (
        <div style={{ background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 6, padding: "10px 12px", marginTop: 8 }}>
          {[{ v: "8-9", d: "Race effort or harder, only a few words" }, { v: "7", d: "Comfortably hard, short phrases" }, { v: "5-6", d: "Easy, you can talk in full sentences" }, { v: "≤4", d: "Very easy, warm-up pace" }].map((r) => (
            <div key={r.v} style={{ display: "flex", gap: 8, padding: "3px 0" }}>
              <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.hazard, fontWeight: 700, width: 36, flexShrink: 0 }}>{r.v}</span>
              <span style={{ fontFamily: FONT_BODY, fontSize: 15.5, color: C.textDim, lineHeight: 1.4 }}>{r.d}</span>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: 10 }}>
        <div style={label}>TIME (MIN : SEC)</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <input type="text" inputMode="numeric" pattern="[0-9]*" placeholder="min" value={form.min} onChange={set("min")} style={{ ...inp, flex: 1, textAlign: "center" }} />
          <span style={{ fontFamily: FONT_MONO, fontSize: 22, color: C.textDim }}>:</span>
          <input type="text" inputMode="numeric" pattern="[0-9]*" placeholder="sec" value={form.sec} onChange={set("sec")} style={{ ...inp, flex: 1, textAlign: "center" }} />
        </div>
      </div>

      <div style={{ marginTop: 10 }}>
        <div style={label}>DATE YOU RAN</div>
        <input type="date" max={todayStr()} value={form.date} onChange={set("date")} style={{ ...inp, WebkitAppearance: "none", appearance: "none", display: "block", textAlign: "left" }} />
      </div>

      <div style={{ marginTop: 14, display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
        <span style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.textFaint }}>PACE</span>
        <span style={{ fontFamily: FONT_DISPLAY, fontSize: 30, color: livePace != null ? C.text : C.textFaint }}>{fmtPace(livePace)}</span>
        <span style={{ fontFamily: FONT_MONO, fontSize: 16, color: C.textDim }}>/km{paceNote ? ` ${paceNote}` : ""}</span>
      </div>

      <div style={{ fontFamily: FONT_BODY, fontSize: 16, color: C.textDim, marginTop: 6, lineHeight: 1.45 }}>
        {prev ? (
          <>
            Last {runTypeLabel(runType).toLowerCase()} run ({fmtRunDate(prev.date, { day: "numeric", month: "short" })}): {fmtKm(prev.distanceKm)} km in {fmtRunTime(prev.seconds)}, {fmtPace(prevPace)} /km{paceNote ? ` ${paceNote}` : ""}{prev.rpe != null ? `, RPE ${prev.rpe}` : ""}
            {diff != null && (
              <div style={{ fontFamily: FONT_MONO, fontSize: 16, marginTop: 2, color: diff < 0 ? C.good : diff > 0 ? C.hazard : C.textDim }}>
                {diff < 0 ? `${-diff}s/km faster than last time` : diff > 0 ? `${diff}s/km slower than last time` : "Same pace as last time"}
              </div>
            )}
          </>
        ) : `No earlier ${runTypeLabel(runType).toLowerCase()} run to compare with yet.`}
      </div>

      {error && <div style={{ fontFamily: FONT_BODY, fontSize: 16, color: C.hazard, marginTop: 8 }}>{error}</div>}

      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button onClick={save} disabled={!dirty} style={{ flex: 2, background: dirty ? C.signal : "none", border: `1px solid ${C.signal}`, borderRadius: 8, padding: "12px", color: dirty ? "#1A1A1A" : C.signal, fontFamily: FONT_DISPLAY, fontSize: 18, letterSpacing: 1, textTransform: "uppercase", cursor: dirty ? "pointer" : "default", opacity: dirty ? 1 : 0.7 }}>
          {!existing ? "Save run" : dirty ? "Update run" : "Run saved"}
        </button>
        {existing && (
          <button onClick={clear} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 4, background: "none", border: `1px solid ${C.line}`, borderRadius: 8, padding: "12px", color: C.textDim, fontFamily: FONT_MONO, fontSize: 15, cursor: "pointer" }}>
            <Trash2 size={14} /> Clear
          </button>
        )}
      </div>
    </div>
  );
}

// Pace over time. Faster pace (a smaller number) is drawn higher, so up means improving.
function PaceChart({ runs, showLine }) {
  const W = 360, H = 180, PADL = 46, PADR = 14, PADT = 14, PADB = 30;
  const pts = runs.map((r) => ({ r, p: runPaceSec(r) })).filter((d) => d.p != null);
  if (!pts.length) return null;
  const paces = pts.map((d) => d.p);
  let lo = Math.min(...paces), hi = Math.max(...paces);
  if (hi - lo < 20) { const mid = (hi + lo) / 2; lo = mid - 10; hi = mid + 10; }
  const x = (i) => (pts.length === 1 ? (PADL + W - PADR) / 2 : PADL + (i / (pts.length - 1)) * (W - PADL - PADR));
  const y = (p) => PADT + ((p - lo) / (hi - lo)) * (H - PADT - PADB);
  const txt = { fill: "#9CA3A6", fontSize: 14, fontFamily: FONT_MONO };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: "block" }}>
      {[0, 0.5, 1].map((t, i) => {
        const yy = PADT + t * (H - PADT - PADB);
        return (
          <g key={i}>
            <line x1={PADL} x2={W - PADR} y1={yy} y2={yy} stroke="#292D2F" strokeDasharray="3 3" />
            <text x={PADL - 6} y={yy + 5} textAnchor="end" {...txt}>{fmtPace(lo + t * (hi - lo))}</text>
          </g>
        );
      })}
      {showLine && pts.length > 1 && <polyline points={pts.map((d, i) => `${x(i)},${y(d.p)}`).join(" ")} fill="none" stroke={RUN_TYPE_COLORS[pts[0].r.runType] || C.signal} strokeWidth="2.5" />}
      {pts.map((d, i) => <circle key={d.r.id || i} cx={x(i)} cy={y(d.p)} r="4.5" fill={RUN_TYPE_COLORS[d.r.runType] || C.signal} />)}
      <text x={PADL} y={H - 6} {...txt}>{fmtRunDate(pts[0].r.date, { day: "numeric", month: "short" })}</text>
      {pts.length > 1 && <text x={W - PADR} y={H - 6} textAnchor="end" {...txt}>{fmtRunDate(pts[pts.length - 1].r.date, { day: "numeric", month: "short" })}</text>}
    </svg>
  );
}

function RunsSection({ runLogs }) {
  const sorted = useMemo(() => [...(runLogs || [])].sort(compareRuns), [runLogs]);
  const [filter, setFilter] = useState(() => (sorted.some((r) => r.runType === "easy") ? "easy" : "all"));
  const types = RUN_TYPES.filter((t) => sorted.some((r) => r.runType === t.id));
  const shown = filter === "all" ? sorted : sorted.filter((r) => r.runType === filter);
  const pill = (active) => ({ background: active ? C.signalDim : "none", border: `1px solid ${active ? C.signal : C.line}`, borderRadius: 16, padding: "6px 12px", color: active ? C.text : C.textDim, fontFamily: FONT_MONO, fontSize: 15, cursor: "pointer" });

  return (
    <>
      <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, letterSpacing: 1, margin: "4px 0 10px" }}>RUNS</div>
      {sorted.length === 0 ? (
        <div style={{ fontFamily: FONT_BODY, color: C.textFaint, fontSize: 17, marginBottom: 20 }}>No runs logged yet. Log one on your Tuesday Run Day.</div>
      ) : (
        <>
          <div style={{ background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 10, padding: 14, marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
              <TrendingUp size={14} color={C.signal} />
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.text, letterSpacing: 1 }}>PACE (MIN/KM)</div>
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: C.textDim, marginBottom: 10 }}>
              Higher on the chart means faster.{RUN_AVG_TYPES.includes(filter) ? ` ${runTypeLabel(filter)} pace is the avg, whole session.` : ""}
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
              <button onClick={() => setFilter("all")} style={pill(filter === "all")}>All</button>
              {types.map((t) => <button key={t.id} onClick={() => setFilter(t.id)} style={pill(filter === t.id)}>{t.label}</button>)}
            </div>
            {shown.length ? <PaceChart runs={shown} showLine={filter !== "all"} /> : <div style={{ fontFamily: FONT_BODY, color: C.textFaint, fontSize: 16 }}>No {runTypeLabel(filter).toLowerCase()} runs yet.</div>}
          </div>

          {[...sorted].reverse().map((r) => {
            const note = runPaceNote(r.runType);
            return (
              <div key={r.id} style={{ background: C.bgCard, border: `1px solid ${C.line}`, borderLeft: `4px solid ${RUN_TYPE_COLORS[r.runType] || C.signal}`, borderRadius: 8, padding: 12, marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <div>
                  <div style={{ fontFamily: FONT_BODY, fontWeight: 600, color: C.text, fontSize: 17 }}>{runTypeLabel(r.runType)} · {fmtKm(r.distanceKm)} km</div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, marginTop: 2 }}>{fmtRunDate(r.date)}</div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textDim, marginTop: 2 }}>W{r.week} · {fmtRunTime(r.seconds)}{r.rpe != null ? ` · RPE ${r.rpe}` : ""}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontFamily: FONT_MONO, fontSize: 19, color: C.signal, fontWeight: 700 }}>{fmtPace(runPaceSec(r))} /km</div>
                  {note && <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.textFaint, marginTop: 2 }}>{note}</div>}
                </div>
              </div>
            );
          })}
          <div style={{ marginBottom: 20 }} />
        </>
      )}
    </>
  );
}

/* =========================================================================
   LOG TAB
   ======================================================================= */
function SingleLineChart({ points }) {
  const W = 560, H = 140, PAD = 28;
  if (!points || points.length < 2) return null;
  const weeks = points.map((p) => p.week);
  const vals = points.map((p) => p.weight);
  const minW = Math.min(...weeks), maxW = Math.max(...weeks);
  const minV = Math.min(...vals), maxV = Math.max(...vals);
  const x = (w) => PAD + ((w - minW) / Math.max(1, maxW - minW)) * (W - PAD * 2);
  const y = (v) => H - PAD - ((v - minV) / Math.max(1, maxV - minV || 1)) * (H - PAD * 2);
  const pts = points.map((p) => `${x(p.week)},${y(p.weight)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} style={{ display: "block" }}>
      {[0, 0.5, 1].map((t, i) => (
        <line key={i} x1={PAD} x2={W - PAD} y1={PAD + t * (H - PAD * 2)} y2={PAD + t * (H - PAD * 2)} stroke="#292D2F" strokeDasharray="3 3" />
      ))}
      <polyline points={pts} fill="none" stroke={C.hazard} strokeWidth="2" />
      {points.map((p, i) => <circle key={i} cx={x(p.week)} cy={y(p.weight)} r="3" fill={C.hazard} />)}
      <text x={PAD} y={H - 6} fill="#6B7275" fontSize="13" fontFamily="'JetBrains Mono', monospace">W{minW}</text>
      <text x={W - PAD} y={H - 6} textAnchor="end" fill="#6B7275" fontSize="13" fontFamily="'JetBrains Mono', monospace">W{maxW}</text>
    </svg>
  );
}

function LogTab({ logs, timerLogs, runLogs }) {
  const completedDays = useMemo(() => allCompletedDays(logs), [logs]);
  const [expanded, setExpanded] = useState(null);

  const byExercise = useMemo(() => {
    const map = {};
    allEntries(logs).forEach((e) => {
      if (e.weight == null) return;
      if (!map[e.name]) map[e.name] = [];
      map[e.name].push(e);
    });
    Object.values(map).forEach((arr) => arr.sort((a, b) => a.week - b.week));
    return map;
  }, [logs]);

  const chartData = useMemo(() => {
    const byWeek = {};
    allEntries(logs).forEach((e) => {
      if (!e.liftKey || e.weight == null) return;
      if (!byWeek[e.week]) byWeek[e.week] = { week: e.week };
      byWeek[e.week][e.liftKey] = e.weight;
    });
    return Object.values(byWeek).sort((a, b) => a.week - b.week);
  }, [logs]);

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "calc(env(safe-area-inset-top) + 36px) 16px 100px" }}>
      <div style={{ fontFamily: FONT_MONO, color: C.hazard, fontSize: 16, letterSpacing: 2, marginBottom: 4 }}>LOG</div>
      <h1 style={{ fontFamily: FONT_DISPLAY, fontSize: 33, color: C.text, margin: "0 0 16px", textTransform: "uppercase" }}>Your progress</h1>

      <CalendarView completedDays={completedDays} />

      {chartData.length > 1 && (
        <div style={{ background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 10, padding: 14, marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
            <TrendingUp size={14} color={C.hazard} />
            <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.text, letterSpacing: 1 }}>MAIN LIFTS</div>
          </div>
          <MiniLineChart data={chartData} />
        </div>
      )}

      <RunsSection runLogs={runLogs} />

      <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, letterSpacing: 1, marginBottom: 10 }}>EXERCISE HISTORY</div>
      {Object.keys(byExercise).length === 0 && <div style={{ fontFamily: FONT_BODY, color: C.textFaint, fontSize: 17, marginBottom: 20 }}>Nothing logged yet — complete a session to see progression here.</div>}
      {Object.entries(byExercise).map(([name, arr]) => {
        const isOpen = expanded === name;
        const chartPoints = arr.map((e) => ({ week: e.week, weight: e.weight }));
        const tableRows = [...arr].reverse();
        return (
          <div key={name} style={{ background: C.bgCard, border: `1px solid ${C.line}`, borderRadius: 8, padding: 14, marginBottom: 10 }}>
            <button onClick={() => setExpanded(isOpen ? null : name)} style={{ width: "100%", background: "none", border: "none", padding: 0, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 600, color: C.text, fontSize: 18 }}>{name}</div>
              <ChevronRight size={16} color={C.textFaint} style={{ transform: isOpen ? "rotate(90deg)" : "none" }} />
            </button>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
              {arr.map((e, i) => (
                <span key={i} style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textDim, background: C.bgRaised, padding: "4px 8px", borderRadius: 4 }}>
                  W{e.week}: {fmtKg(e.weight)}kg
                </span>
              ))}
            </div>
            {isOpen && (
              <div style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${C.line}` }}>
                <SingleLineChart points={chartPoints} />
                <div style={{ marginTop: 12 }}>
                  {tableRows.map((e, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderTop: i > 0 ? `1px solid ${C.lineFaint}` : "none" }}>
                      <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textDim }}>{e.date ? new Date(e.date).toLocaleDateString() : `Week ${e.week}`}</span>
                      <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.text, fontWeight: 700 }}>{fmtKg(e.weight)}kg</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}

      <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, letterSpacing: 1, margin: "24px 0 10px" }}>CONDITIONING TIMES</div>
      {(!timerLogs || timerLogs.length === 0) && <div style={{ fontFamily: FONT_BODY, color: C.textFaint, fontSize: 17 }}>No timed sessions logged yet.</div>}
      {(timerLogs || []).slice().reverse().map((t, i) => (
        <div key={i} style={{ background: C.bgCard, border: `1px solid ${C.line}`, borderRadius: 8, padding: 12, marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 600, color: C.text, fontSize: 17 }}>{t.label}</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, marginTop: 2 }}>{TIMER_MODES.find((m) => m.id === t.mode)?.label} · {new Date(t.date).toLocaleDateString()}</div>
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 19, color: C.hazard, fontWeight: 700 }}>{t.result}</div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   WARM-UP BLOCK
   ======================================================================= */
function WarmupBlock({ warmup }) {
  if (!warmup || warmup.length === 0) return null;
  const totalSec = warmup.reduce((s, w) => s + w.seconds, 0);
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, letterSpacing: 1, marginBottom: 8 }}>
        WARM-UP · {Math.round(totalSec / 60)} MIN
      </div>
      {warmup.map((w, i) => (
        <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "8px 0", borderBottom: i < warmup.length - 1 ? `1px solid ${C.lineFaint}` : "none" }}>
          <div style={{ fontFamily: FONT_MONO, color: C.signal, fontSize: 15, width: 34, flexShrink: 0, paddingTop: 1 }}>{fmtTime(w.seconds)}</div>
          <div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 600, color: C.text, fontSize: 17 }}>{w.name}</div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 15.5, color: C.textDim, marginTop: 1 }}>{w.detail}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   PROGRAM TAB (dashboard + session)
   ======================================================================= */
const STALE_WORKOUT_SECONDS = 90 * 60; // 90 min — longest planned session is 60 min, so beyond this it's a forgotten Finish, not a real one

function LiveStopwatch({ startedAtIso, onReset }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const elapsed = Math.max(0, (now - new Date(startedAtIso).getTime()) / 1000);
  const stale = elapsed > STALE_WORKOUT_SECONDS;

  if (stale) {
    return (
      <div style={{ background: C.hazardDim, border: `1px solid ${C.hazard}`, borderRadius: 8, padding: 12, marginBottom: 14 }}>
        <div style={{ fontFamily: FONT_BODY, fontWeight: 600, color: C.hazard, fontSize: 16 }}>This looks like an old, forgotten start</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: C.textDim, marginTop: 4, lineHeight: 1.4 }}>
          Started {fmtDuration(elapsed)} ago — probably a session you forgot to finish. Reset it to start fresh.
        </div>
        <button onClick={onReset} style={{ marginTop: 10, background: C.hazard, border: "none", borderRadius: 6, padding: "8px 14px", color: "#1A1A1A", fontFamily: FONT_DISPLAY, fontSize: 15, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>
          Reset now
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
      <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.hazard }} />
      <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textDim, letterSpacing: 1 }}>WORKOUT TIME</span>
      <span style={{ fontFamily: FONT_DISPLAY, fontSize: 24, color: C.text }}>{fmtDuration(elapsed)}</span>
    </div>
  );
}

function FinisherPicker({ activeKey, availableKeys, onSelect, onClose }) {
  return (
    <div style={{ background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 10, padding: 14, marginBottom: 10 }}>
      <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.textFaint, letterSpacing: 1, marginBottom: 10 }}>SWAP THIS FINISHER</div>
      {availableKeys.map((key) => {
        const meta = FINISHER_META[key];
        const isActive = key === activeKey;
        return (
          <button key={key} onClick={() => onSelect(key)} style={{
            width: "100%", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center",
            background: isActive ? C.hazardDim : C.bgCard, border: `1px solid ${isActive ? C.hazard : C.line}`,
            borderRadius: 8, padding: "10px 12px", marginBottom: 8, cursor: "pointer",
          }}>
            <div>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 600, color: isActive ? C.hazard : C.text, fontSize: 17 }}>{meta.label}</div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 14.5, color: C.textFaint, marginTop: 2 }}>{meta.space}</div>
            </div>
            {isActive && <CheckCircle2 size={16} color={C.hazard} />}
          </button>
        );
      })}
      <button onClick={onClose} style={{ width: "100%", background: "none", border: "none", color: C.textDim, fontFamily: FONT_MONO, fontSize: 15, padding: "8px 0 0", cursor: "pointer" }}>Close</button>
    </div>
  );
}

function RepsStepper({ value, onChange, label = "REPS/ROUNDS" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
      <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: C.textFaint, letterSpacing: 1 }}>{label}</span>
      <button onClick={() => onChange(Math.max(0, (value || 0) - 1))} style={{ width: 28, height: 28, borderRadius: "50%", border: `1px solid ${C.line}`, background: C.bgRaised, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Minus size={13} color={C.text} /></button>
      <span style={{ fontFamily: FONT_MONO, fontSize: 18, color: C.text, minWidth: 20, textAlign: "center" }}>{value || 0}</span>
      <button onClick={() => onChange((value || 0) + 1)} style={{ width: 28, height: 28, borderRadius: "50%", border: `1px solid ${C.line}`, background: C.bgRaised, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Plus size={13} color={C.text} /></button>
    </div>
  );
}

function estimateMainWeight(template, liftKey, profile, logs, week) {
  const oneRm = profile[liftKey];
  if (!oneRm) return null;
  if (template === "default") return mainLiftWeight(profile, logs, liftKey, week);
  if (template === "simplesinister" || isFixedTemplate(template)) return null; // not a barbell-1RM progression under these templates
  const entries = buildMainEntries(template, "summary", liftKey, "", "", profile, logs, week, 4, "6-8");
  return entries && entries[0] ? entries[0].weightKg : null;
}

function ProgramSummary({ profile, logs, week, template }) {
  const [expanded, setExpanded] = useState(false);
  const isH2 = template === "hyrox2";
  const phaseList = isH2 ? h2Phases() : PHASES;
  const phase = isH2 ? h2Stage(week) : getPhase(week);
  const liftLabels = { squat: "Squat", swissBench: "Bench", trapDeadlift: "Deadlift", ohp: "OHP" };
  const tmpl = STRENGTH_TEMPLATES.find((t) => t.id === template) || STRENGTH_TEMPLATES[0];

  const deltas = isFixedTemplate(template) ? [] : template === "simplesinister"
    ? (() => {
        const w1 = simpleSinisterWeight(1), wNow = simpleSinisterWeight(week);
        return wNow > w1 ? [{ label: "KB Swings", delta: wNow - w1 }] : [];
      })()
    : Object.entries(liftLabels).map(([key, label]) => {
        const w1 = estimateMainWeight(template, key, profile, logs, 1);
        const wNow = estimateMainWeight(template, key, profile, logs, week);
        if (w1 == null || wNow == null || wNow <= w1) return null;
        return { label, delta: wNow - w1 };
      }).filter(Boolean);

  return (
    <div style={{ background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 10, padding: 16, marginBottom: 16 }}>
      <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.hazard, letterSpacing: 1, marginBottom: 6 }}>PROGRAM OVERVIEW</div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 16, color: C.text, lineHeight: 1.5 }}>
        {PROGRAM_WEEKS}-week Hyrox build · Week {week} of {PROGRAM_WEEKS} · <span style={{ fontWeight: 600 }}>{template === "raceprep" ? racePrepStage(week).name : phase.name}</span>
      </div>
      <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: C.textDim, marginTop: 4, lineHeight: 1.5 }}>
        {isH2
          ? `Hyrox #2 (singles): 4 sessions a week. Runs are 5K minimum, the sled push gets its own day, wall balls are practised twice a week, and the last 2 weeks taper into race day. ${phase.focus}.`
          : template === "raceprep"
          ? "Race Prep: endurance and HIIT first, strength held at maintenance. Tapers automatically into race week."
          : template === "default"
          ? `Working sets run ${Math.round(phase.intensity[0] * 100)}%→${Math.round(phase.intensity[1] * 100)}% of your 1RM this phase, ${phase.id === "peak" ? "no deload — stay fresh" : phase.id === "race" ? "tapering into race week" : "deloading every 4th week"}.`
          : `Strength style: ${tmpl.name} — ${tmpl.blurb}`}
      </div>

      {deltas.length > 0 && (
        <>
          <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
            {deltas.map((d) => (
              <span key={d.label} style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.good, background: "rgba(127,176,105,0.12)", border: "1px solid rgba(127,176,105,0.4)", borderRadius: 4, padding: "4px 8px" }}>
                {d.label} +{fmtKg(d.delta)}kg since Week 1
              </span>
            ))}
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 14.5, color: C.textFaint, marginTop: 8, fontStyle: "italic" }}>
            Great work — that's real progress. Keep stacking these weeks.
          </div>
        </>
      )}

      <button onClick={() => setExpanded((e) => !e)} style={{ marginTop: 12, background: "none", border: "none", color: C.signal, fontFamily: FONT_MONO, fontSize: 14, letterSpacing: 0.5, cursor: "pointer", padding: 0, display: "flex", alignItems: "center", gap: 4 }}>
        {expanded ? "Hide" : "See"} full phase breakdown <ChevronRight size={12} style={{ transform: expanded ? "rotate(90deg)" : "none" }} />
      </button>

      {expanded && (
        <div style={{ marginTop: 10 }}>
          {phaseList.map((p) => (
            <div key={p.id} style={{ padding: "8px 0", borderTop: `1px solid ${C.lineFaint}` }}>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 600, color: p.id === phase.id ? C.hazard : C.text, fontSize: 15 }}>
                {p.name} · Weeks {p.range[0]}-{p.range[1]}
              </div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: C.textDim, marginTop: 2 }}>
                {isH2 ? p.focus : `${Math.round(p.intensity[0] * 100)}%→${Math.round(p.intensity[1] * 100)}% of 1RM · ${p.sets} sets · ${p.focus}`}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TimedResults({ results, kind, onRemove }) {
  const list = (results || []).filter((r) => (r.kind || "cond") === kind);
  if (list.length === 0) return null;
  return (
    <div style={{ background: C.hazardDim, border: `1px solid ${C.hazard}`, borderRadius: 8, padding: 12, margin: "10px 0" }}>
      <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.hazard, letterSpacing: 1, marginBottom: 6 }}>TIMED RESULT{list.length > 1 ? "S" : ""}</div>
      {list.map((r, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "4px 0" }}>
          <div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 600, color: C.text, fontSize: 18 }}>{r.result}</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.textDim }}>
              Finished {new Date(r.date).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })} · {fmtCompletedDate(r.date)}
            </div>
          </div>
          <button onClick={() => onRemove(r)} title="Remove this result" style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}><Trash2 size={14} color={C.textFaint} /></button>
        </div>
      ))}
    </div>
  );
}

function ProgramTab({ profile, logs, equipment, template, saveEntry, saveDayMeta, week, setWeek, engine, onOpenTimer, onTimeWorkout, activeDay, setActiveDay, blockStart, runLogs, saveRun, removeRun }) {
  const [quoteIdx] = useState(() => Math.floor(Math.random() * QUOTES.length));
  const [tipIdx] = useState(() => Math.floor(Math.random() * TIPS.length));
  const [showFinisherPicker, setShowFinisherPicker] = useState(false);

  const isH2 = template === "hyrox2";
  const phaseList = isH2 ? h2Phases() : PHASES;
  const phase = isH2 ? h2Stage(week) : getPhase(week);
  const deload = isH2 ? h2Deload(week) : isDeload(week);
  const phaseIdx = phaseList.findIndex((p) => p.id === phase.id);
  const startsIn = blockStart ? Math.ceil((new Date(blockStart) - new Date()) / 86400000) : 0;
  const sessions = useMemo(() => getDayDefs(template, equipment).map((d) => ({ ...d, session: buildDaySession(d.key, week, profile, logs, equipment, template) })).map((s) => ({ ...s, mins: s.session?.mins || s.mins })), [week, profile, logs, equipment, template]);
  const active = activeDay ? sessions.find((s) => s.key === activeDay) : null;
  const wk = wKey(week);

  const openDay = (key) => { setActiveDay(key); setShowFinisherPicker(false); };
  const startWorkout = (key, dayType) => saveDayMeta(key, { startedAt: new Date().toISOString(), dayType, completedAt: null });
  const finishWorkout = (key, dayType) => saveDayMeta(key, { completedAt: new Date().toISOString(), dayType });
  const resetDay = (key) => {
    if (!window.confirm("Reset this day? This clears the start/finish time (your logged sets and weights stay).")) return;
    saveDayMeta(key, { startedAt: null, completedAt: null });
  };
  const resetDaySilent = (key) => saveDayMeta(key, { startedAt: null, completedAt: null });

  if (active) {
    const { session, label, mins } = active;
    const dayMeta = logs[wk]?.days?.[active.key];
    const started = !!dayMeta?.startedAt;
    const completed = !!dayMeta?.completedAt;
    const conditioningReps = dayMeta?.conditioningReps || {};
    return (
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "calc(env(safe-area-inset-top) + 36px) 16px 100px" }}>
        <button onClick={() => setActiveDay(null)} style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", color: C.textDim, fontFamily: FONT_BODY, fontSize: 17, cursor: "pointer", padding: 0, marginBottom: 16 }}>
          <ChevronLeft size={16} /> Back to week {week}
        </button>
        <MiniTimerBar engine={engine} onOpen={onOpenTimer} />
        <div style={{ marginBottom: 6 }}><Pill tone={session?.sim ? "signal" : "hazard"}>{label} · {mins} min</Pill></div>
        <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 33, color: C.text, margin: "6px 0 4px", textTransform: "uppercase" }}>{session.dayType}</h2>
        {session.note && <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: C.textDim, lineHeight: 1.5, marginBottom: 10 }}>{session.note}</div>}
        {deload && template !== "raceprep" && <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: C.signal, marginBottom: 8 }}>DELOAD WEEK — reduced load, same intent</div>}

        {completed && (
          <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: C.hazard, marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
            <CheckCircle2 size={14} /> Completed {fmtCompletedDate(dayMeta.completedAt)}
            {dayMeta.startedAt && ` · ${fmtDuration((new Date(dayMeta.completedAt) - new Date(dayMeta.startedAt)) / 1000)}`}
          </div>
        )}
        {started && !completed && <LiveStopwatch startedAtIso={dayMeta.startedAt} onReset={() => resetDaySilent(active.key)} />}

        {!started && (
          <button onClick={() => startWorkout(active.key, session.dayType)} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: C.hazard, border: "none", borderRadius: 8, padding: "14px", color: "#1A1A1A", fontFamily: FONT_DISPLAY, fontSize: 19, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer", marginBottom: 16 }}>
            <Play size={18} /> Start Workout
          </button>
        )}

        <WarmupBlock warmup={session.warmup} />

        {session?.sim ? (
          <>
            <SimBlock sim={session.sim} />
            <button onClick={() => onTimeWorkout(session.sim.title, session.sim.stations, { dayKey: active.key, week, kind: "sim" })} style={{ marginTop: 14, width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: C.signalDim, border: `1px solid ${C.signal}`, borderRadius: 8, padding: "12px", color: C.signal, fontFamily: FONT_DISPLAY, fontSize: 18, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>
              <TimerIcon size={16} /> Time this session
            </button>
            <TimedResults results={dayMeta?.timedResults} kind="sim" onRemove={(r) => saveDayMeta(active.key, { timedResults: (dayMeta.timedResults || []).filter((x) => x !== r) })} />
          </>
        ) : (() => {
          // Most days show strength first, then conditioning. Days marked condFirst
          // (the hyrox2 run day) flip that, so the run and its log come before the prehab.
          const condFirst = !!session.condFirst;
          const strengthSection = (
            <>
            <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, letterSpacing: 1, margin: condFirst ? "20px 0 8px" : "16px 0 8px" }}>{session.strengthHeading || "STRENGTH"}</div>
            {session.strength.map((ex) => <ExerciseCard key={ex.id} ex={ex} week={week} logs={logs} dayType={session.dayType} onSave={saveEntry} />)}
            </>
          );
          const condSection = (
            <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: condFirst ? "16px 0 8px" : "20px 0 8px" }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textFaint, letterSpacing: 1 }}>{session.condHeading || "CONDITIONING"} · {session.conditioningLabel || "MIXED SESSION"}</div>
              <button onClick={() => onTimeWorkout(`${session.dayType} Finisher`, session.conditioning, { dayKey: active.key, week, kind: "cond" })} style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", color: C.signal, fontFamily: FONT_MONO, fontSize: 15, cursor: "pointer" }}><TimerIcon size={13} /> Time it</button>
            </div>
            {FINISHER_META[session.conditioningKey] && (
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 19, color: C.signal, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>
                {FINISHER_META[session.conditioningKey].label}
              </div>
            )}
            {(session.conditioning || []).map((c, i) => (
              <div key={i} style={{ background: C.bgCard, border: `1px solid ${C.line}`, borderRadius: 8, padding: 14, marginBottom: 8 }}>
                <div style={{ fontFamily: FONT_BODY, fontWeight: 600, color: C.text, fontSize: 18 }}>{c.name}</div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 16, color: C.textDim, marginTop: 3 }}>{c.detail}</div>
                {!c.noCount && <RepsStepper value={conditioningReps[i]} onChange={(v) => saveDayMeta(active.key, { conditioningReps: { ...conditioningReps, [i]: v } })} />}
              </div>
            ))}
            <TimedResults results={dayMeta?.timedResults} kind="cond" onRemove={(r) => saveDayMeta(active.key, { timedResults: (dayMeta.timedResults || []).filter((x) => x !== r) })} />
            {session.runType && <RunLogBox session={session} week={week} dayKey={active.key} blockStart={blockStart} runLogs={runLogs} onSave={saveRun} onRemove={removeRun} />}
            {showFinisherPicker ? (
              <FinisherPicker
                activeKey={session.conditioningKey}
                availableKeys={getAllFinisherKeys(equipment)}
                onSelect={(key) => { saveDayMeta(active.key, { finisherOverride: key }); setShowFinisherPicker(false); }}
                onClose={() => setShowFinisherPicker(false)}
              />
            ) : isFixedTemplate(template) ? null : (
              <button onClick={() => setShowFinisherPicker(true)} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "none", border: `1px dashed ${C.line}`, borderRadius: 8, padding: "10px", color: C.textDim, fontFamily: FONT_MONO, fontSize: 15, letterSpacing: 0.5, cursor: "pointer", marginBottom: 8 }}>
                <RotateCcw size={13} /> Select New Workout
              </button>
            )}
            </>
          );
          return condFirst ? <>{condSection}{strengthSection}</> : <>{strengthSection}{condSection}</>;
        })()}

        {started && !completed && (
          <button onClick={() => finishWorkout(active.key, session.dayType)} style={{ marginTop: 20, width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "none", border: `1px solid ${C.hazard}`, borderRadius: 8, padding: "14px", color: C.hazard, fontFamily: FONT_DISPLAY, fontSize: 19, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>
            <CheckCircle2 size={18} /> Finish Workout
          </button>
        )}
        {started && (
          <button onClick={() => resetDay(active.key)} style={{ marginTop: 10, width: "100%", background: "none", border: "none", color: C.textFaint, fontFamily: FONT_MONO, fontSize: 14, padding: "6px 0", cursor: "pointer" }}>
            Reset (accidentally started?)
          </button>
        )}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "calc(env(safe-area-inset-top) + 36px) 16px 100px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img src={APP_ICON} alt="My Trainer" style={{ width: 40, height: 40, borderRadius: 10, flexShrink: 0 }} />
          <div>
            <div style={{ fontFamily: FONT_MONO, color: C.hazard, fontSize: 16, letterSpacing: 2 }}>MY TRAINER</div>
            <h1 style={{ fontFamily: FONT_DISPLAY, fontSize: 35, color: C.text, margin: "2px 0 0", textTransform: "uppercase" }}>Week {week} <span style={{ color: C.textFaint, fontSize: 22 }}>/ {PROGRAM_WEEKS}</span></h1>
          </div>
        </div>
      </div>

      {isH2 && startsIn > 0 && (
        <div style={{ background: C.signalDim, border: `1px solid ${C.signal}`, borderRadius: 10, padding: 14, marginBottom: 16 }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.signal, letterSpacing: 1, marginBottom: 4 }}>BLOCK STARTS {new Date(blockStart).toLocaleDateString()}</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 16, color: C.text, lineHeight: 1.5 }}>{startsIn} day{startsIn === 1 ? "" : "s"} to go. Week 1 is below so you can preview it. Until then: easy walks, mobility, and getting the food routine set up.</div>
        </div>
      )}

      <ProgramSummary profile={profile} logs={logs} week={week} template={template} />

      <MiniTimerBar engine={engine} onOpen={onOpenTimer} sticky={false} />

      <div style={{ background: `linear-gradient(135deg, ${C.hazardDim}, ${C.bgRaised})`, border: `1px solid ${C.hazardDim}`, borderRadius: 10, padding: 16, marginBottom: 16 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
          <Flame size={16} color={C.hazard} style={{ marginTop: 2, flexShrink: 0 }} />
          <div style={{ fontFamily: FONT_BODY, fontStyle: "italic", color: C.text, fontSize: 18, lineHeight: 1.5 }}>"{QUOTES[quoteIdx]}"</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 3, marginBottom: 6 }}>
        {phaseList.map((p, i) => (
          <div key={p.id} style={{ flex: p.range[1] - p.range[0] + 1, height: 5, borderRadius: 3, background: C.hazard, opacity: i === phaseIdx ? 1 : i < phaseIdx ? 0.5 : 0.2 }} />
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.textDim }}>PHASE {phaseIdx + 1}/{phaseList.length} · <span style={{ color: C.text, fontWeight: 700 }}>{phase.name.toUpperCase()}</span> — {phase.focus}</div>
        <PlateStack level={phaseIdx + 1} />
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <button onClick={() => setWeek(Math.max(1, week - 1))} disabled={week === 1} style={{ background: C.bgCard, border: `1px solid ${C.line}`, borderRadius: 6, width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: week === 1 ? "default" : "pointer", opacity: week === 1 ? 0.4 : 1 }}><ChevronLeft size={16} color={C.text} /></button>
        <div style={{ fontFamily: FONT_MONO, fontSize: 16, color: C.textDim }}>{deload ? <span style={{ color: C.signal, fontWeight: 700 }}>DELOAD</span> : "TRAINING WEEK"}</div>
        <button onClick={() => setWeek(Math.min(PROGRAM_WEEKS, week + 1))} disabled={week === PROGRAM_WEEKS} style={{ background: C.bgCard, border: `1px solid ${C.line}`, borderRadius: 6, width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: week === PROGRAM_WEEKS ? "default" : "pointer", opacity: week === PROGRAM_WEEKS ? 0.4 : 1 }}><ChevronRight size={16} color={C.text} /></button>
      </div>

      {sessions.map((s) => {
        const dayMeta = logs[wk]?.days?.[s.key];
        const complete = !!dayMeta?.completedAt;
        const inProgress = !!dayMeta?.startedAt && !complete;
        const duration = dayMeta?.completedAt && dayMeta?.startedAt ? fmtDuration((new Date(dayMeta.completedAt) - new Date(dayMeta.startedAt)) / 1000) : null;
        return (
          <button key={s.key} onClick={() => openDay(s.key)} style={{ width: "100%", textAlign: "left", background: C.bgCard, border: `1px solid ${complete ? C.hazardDim : inProgress ? C.signal : C.line}`, borderRadius: 10, padding: 14, marginBottom: 10, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.textFaint, letterSpacing: 1 }}>{s.label.toUpperCase()} · {s.mins} MIN</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontSize: 22, color: C.text, textTransform: "uppercase", marginTop: 2 }}>{s.session?.dayType}</div>
              {complete ? (
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.hazard, marginTop: 3 }}>
                  Completed {fmtCompletedDate(dayMeta.completedAt)}{duration ? ` · ${duration}` : ""}
                </div>
              ) : inProgress ? (
                <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: C.signal, marginTop: 3 }}>In progress…</div>
              ) : null}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {complete ? <CheckCircle2 size={18} color={C.hazard} /> : inProgress ? <div style={{ width: 10, height: 10, borderRadius: "50%", background: C.signal }} /> : s.key === "sat" ? <Activity size={16} color={C.signal} /> : <div style={{ width: 18, height: 18, borderRadius: "50%", border: `2px solid ${C.textFaint}` }} />}
              <ChevronRight size={16} color={C.textFaint} />
            </div>
          </button>
        );
      })}

      {isH2 && (
        <div style={{ background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 10, padding: 14, marginTop: 8, marginBottom: 10 }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.hazard, letterSpacing: 1, marginBottom: 6 }}>REST DAYS + FAT LOSS</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 16, color: C.textDim, lineHeight: 1.55 }}>
            Wed, Fri and the other weekend day: no hard training. Aim for 8-10k steps every day, and one optional easy 30-45 min walk, bike or incline treadmill (conversational pace) on a rest day. For fat loss, keep a modest daily deficit (around 300-500 kcal) in MyFitnessPal with protein high (roughly 1.6-2.2g per kg), and don't cut further in the last 2 weeks before the race. The 4 hard sessions are the training, so the rest-day work stays easy.
          </div>
        </div>
      )}

      <div style={{ background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 10, padding: 14, marginTop: 8, marginBottom: 16 }}>
        <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.signal, letterSpacing: 1, marginBottom: 6 }}>COACH TIP</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 17, color: C.textDim, lineHeight: 1.5 }}>{TIPS[tipIdx]}</div>
      </div>
    </div>
  );
}

function TabBar({ tab, setTab, timerActive }) {
  const tabs = [
    { id: "program", label: "Program", icon: CalendarDays },
    { id: "timer", label: "Timer", icon: TimerIcon },
    { id: "log", label: "Log", icon: ClipboardList },
  ];
  return (
    <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: C.bgRaised, borderTop: `1px solid ${C.line}`, display: "flex", zIndex: 30, paddingBottom: "env(safe-area-inset-bottom)" }}>
      {tabs.map((t) => {
        const Icon = t.icon; const activeTab = tab === t.id;
        return (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ flex: 1, background: "none", border: "none", padding: "10px 0 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, cursor: "pointer", position: "relative" }}>
            <Icon size={20} color={activeTab ? C.hazard : C.textFaint} />
            <span style={{ fontFamily: FONT_MONO, fontSize: 14, letterSpacing: 0.5, color: activeTab ? C.hazard : C.textFaint, textTransform: "uppercase" }}>{t.label}</span>
            {t.id === "timer" && timerActive && <span style={{ position: "absolute", top: 6, right: "32%", width: 7, height: 7, borderRadius: "50%", background: C.signal }} />}
          </button>
        );
      })}
    </div>
  );
}

/* =========================================================================
   ROOT
   ======================================================================= */
function useWakeLock() {
  const lockRef = useRef(null);

  const requestLock = useCallback(async () => {
    if (!("wakeLock" in navigator)) return;
    try {
      lockRef.current = await navigator.wakeLock.request("screen");
    } catch (e) {
      // Wake Lock can be refused (e.g. low battery) — fail silently, screen will just sleep normally.
    }
  }, []);

  useEffect(() => {
    requestLock();
    const onVisibility = () => {
      // The lock is auto-released whenever the tab/app is backgrounded, so re-acquire on return.
      if (document.visibilityState === "visible") { requestLock(); if (_audioCtx) getAudioCtx(); }
    };
    document.addEventListener("visibilitychange", onVisibility);

    // Safari/iOS only actually grants Wake Lock (and unsuspends AudioContext) inside a real
    // user gesture — a request on page load or a visibility change alone is often silently
    // ignored. Re-requesting on every tap guarantees it catches a genuine gesture and stays held.
    // Audio is only *resumed* here, never created: just opening the app and tapping around
    // shouldn't touch the audio session (that's what was stopping Spotify). Timer/rest taps
    // call primeAudio() themselves, which creates and unlocks it when actually needed.
    const onGesture = () => { requestLock(); if (_audioCtx) getAudioCtx(); };
    document.addEventListener("touchend", onGesture, { passive: true });
    document.addEventListener("click", onGesture);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("touchend", onGesture);
      document.removeEventListener("click", onGesture);
      if (lockRef.current) lockRef.current.release().catch(() => {});
    };
  }, [requestLock]);
}

const DEFAULT_EQUIPMENT = { adjustableBench: false, rower: false, wallball: false, sledPush: false, shoulderCare: true, weekendSun: false };

function SettingsModal({ equipment, onSaveEquipment, template, onSaveTemplate, profile, onSaveOneRMs, raceDate, programWeeks, currentWeek, onSetRaceDay, onStartNewBlock, blockStart, onExportData, onImportData, onReset, onClose }) {
  const [local, setLocal] = useState(equipment);
  const [localTemplate, setLocalTemplate] = useState(template);
  const [oneRMs, setOneRMs] = useState({ squat: profile.squat, swissBench: profile.swissBench, trapDeadlift: profile.trapDeadlift, ohp: profile.ohp });
  const [localRaceDate, setLocalRaceDate] = useState(raceDate || "");
  const [newStart, setNewStart] = useState(blockStart || "2027-01-04");
  const [newRace, setNewRace] = useState("2027-04-24");
  const fileInputRef = useRef(null);
  const [mixMusic, setMixMusic] = useState(mixWithMusic());
  const toggle = (key) => setLocal((l) => ({ ...l, [key]: !l[key] }));
  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        onImportData(data);
      } catch (err) {
        window.alert("That file doesn't look like a valid My Trainer backup.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };
  const items = [
    { key: "adjustableBench", label: "Adjustable Bench", detail: "Unlocks Incline DB Bench Press as a Tuesday accessory" },
    { key: "rower", label: "Rower", detail: "Adds Row as a finisher option, and swaps in real rowing on the Hyrox sim" },
    { key: "wallball", label: "Wall Ball", detail: "Adds Wall Balls as a finisher option, and swaps in real wall balls on the Hyrox sim" },
    { key: "sledPush", label: "Sled with push handles", detail: "Hyrox #2 block: swaps the forward sled drag for a real sled push in your weekend session" },
    { key: "weekendSun", label: "Weekend session on Sunday", detail: "Hyrox #2 block: moves the weekend session to Sunday, so Saturday is the rest day" },
    { key: "shoulderCare", label: "Shoulder care mode", detail: "Hyrox #2 block: rows instead of pull-ups, wall-ball style squats stop at chin height, lighter sled pull" },
  ];
  const rmFields = [
    { key: "squat", label: "Back Squat" },
    { key: "swissBench", label: "Swiss Bar Bench" },
    { key: "trapDeadlift", label: "Trap Bar Deadlift" },
    { key: "ohp", label: "Overhead Press" },
  ];
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "flex-end", zIndex: 50 }} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: C.bgRaised, width: "100%", maxHeight: "85vh", overflowY: "auto", borderRadius: "16px 16px 0 0", border: `1px solid ${C.line}`, borderBottom: "none", padding: "20px 18px calc(env(safe-area-inset-bottom) + 24px)" }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: 24, color: C.text, textTransform: "uppercase", marginBottom: 4 }}>Settings</div>

        <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.hazard, letterSpacing: 1, margin: "18px 0 10px" }}>BACKUP & RESTORE</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: C.textDim, marginBottom: 12, lineHeight: 1.5 }}>
          Your data lives only in this browser, nowhere else. Export a backup regularly — especially before clearing Safari data, switching phones, or reinstalling.
        </div>
        <button onClick={onExportData} style={{ width: "100%", background: C.hazard, border: "none", borderRadius: 8, padding: "12px", color: "#1A1A1A", fontFamily: FONT_DISPLAY, fontSize: 17, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer", marginBottom: 8 }}>
          Export Backup
        </button>
        <input type="file" accept="application/json" ref={fileInputRef} style={{ display: "none" }} onChange={handleFileChange} />
        <button onClick={() => fileInputRef.current.click()} style={{ width: "100%", background: "none", border: `1px solid ${C.line}`, borderRadius: 8, padding: "12px", color: C.textDim, fontFamily: FONT_DISPLAY, fontSize: 17, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>
          Import Backup
        </button>

        <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.textFaint, letterSpacing: 1, margin: "26px 0 10px" }}>SOUND</div>
        <button onClick={() => { const v = !mixMusic; setMixMusic(v); setMixWithMusic(v); }} style={{
          width: "100%", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12,
          background: C.bgCard, border: `1px solid ${mixMusic ? C.hazard : C.line}`, borderRadius: 8, padding: "12px 14px", cursor: "pointer", marginBottom: 8 }}>
          <div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 16, color: C.text, fontWeight: 600 }}>Play over my music</div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 14, color: C.textDim, lineHeight: 1.4, marginTop: 3 }}>
              {mixMusic
                ? "On: Spotify keeps playing and timer beeps play on top. Beeps are muted if your iPhone's silent switch is on."
                : "Off: beeps play even on silent, but opening a timer pauses Spotify and other music."}
            </div>
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: mixMusic ? C.hazard : C.textFaint, flexShrink: 0 }}>{mixMusic ? "ON" : "OFF"}</div>
        </button>

        <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.textFaint, letterSpacing: 1, margin: "18px 0 10px" }}>UPDATE 1RMS</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: C.textDim, marginBottom: 12, lineHeight: 1.5 }}>
          Got stronger? Update your maxes here and every future week's target weight recalculates from the new numbers.
        </div>
        {rmFields.map((f) => (
          <div key={f.key} style={{ marginBottom: 10 }}>
            <label style={{ fontFamily: FONT_BODY, fontSize: 14, color: C.text, fontWeight: 600, display: "block", marginBottom: 4 }}>{f.label} (kg)</label>
            <input type="number" inputMode="decimal" value={oneRMs[f.key]}
              onChange={(e) => setOneRMs((r) => ({ ...r, [f.key]: parseFloat(e.target.value) || 0 }))}
              style={{ width: "100%", background: C.bgCard, border: `1px solid ${C.line}`, borderRadius: 6, padding: "10px 12px", color: C.text, fontFamily: FONT_MONO, fontSize: 18, boxSizing: "border-box", outline: "none" }} />
          </div>
        ))}
        <button onClick={() => onSaveOneRMs(oneRMs)} style={{ width: "100%", background: C.hazard, border: "none", borderRadius: 8, padding: "12px", color: "#1A1A1A", fontFamily: FONT_DISPLAY, fontSize: 17, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer", marginTop: 4 }}>
          Save 1RMs
        </button>

        <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.textFaint, letterSpacing: 1, margin: "26px 0 10px" }}>STRENGTH STYLE</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: C.textDim, marginBottom: 12, lineHeight: 1.5 }}>
          Swap how your main lift is programmed each day. Accessories, warm-ups, and conditioning stay the same either way.
        </div>
        {STRENGTH_TEMPLATES.map((t) => (
          <button key={t.id} onClick={() => setLocalTemplate(t.id)} style={{
            width: "100%", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center",
            background: localTemplate === t.id ? C.hazardDim : C.bgCard, border: `1px solid ${localTemplate === t.id ? C.hazard : C.line}`,
            borderRadius: 8, padding: "10px 12px", marginBottom: 8, cursor: "pointer",
          }}>
            <div>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 600, color: localTemplate === t.id ? C.hazard : C.text, fontSize: 17 }}>{t.name}</div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 14.5, color: C.textFaint, marginTop: 2, lineHeight: 1.4 }}>{t.blurb}</div>
            </div>
            {localTemplate === t.id && <CheckCircle2 size={18} color={C.hazard} style={{ flexShrink: 0, marginLeft: 8 }} />}
          </button>
        ))}
        <button onClick={() => onSaveTemplate(localTemplate)} style={{ width: "100%", background: C.hazard, border: "none", borderRadius: 8, padding: "12px", color: "#1A1A1A", fontFamily: FONT_DISPLAY, fontSize: 17, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer", marginTop: 4 }}>
          Save Strength Style
        </button>

        <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.textFaint, letterSpacing: 1, margin: "26px 0 10px" }}>EQUIPMENT</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: C.textDim, marginBottom: 12, lineHeight: 1.5 }}>
          Tell the agent what else you've got — it'll automatically work new options into your programming.
        </div>
        {items.map((it) => (
          <button key={it.key} onClick={() => toggle(it.key)} style={{
            width: "100%", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center",
            background: local[it.key] ? C.hazardDim : C.bgCard, border: `1px solid ${local[it.key] ? C.hazard : C.line}`,
            borderRadius: 8, padding: "10px 12px", marginBottom: 8, cursor: "pointer",
          }}>
            <div>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 600, color: local[it.key] ? C.hazard : C.text, fontSize: 17 }}>{it.label}</div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 14.5, color: C.textFaint, marginTop: 2 }}>{it.detail}</div>
            </div>
            <CheckCircle2 size={18} color={local[it.key] ? C.hazard : C.textFaint} />
          </button>
        ))}
        <button onClick={() => onSaveEquipment(local)} style={{ width: "100%", background: C.hazard, border: "none", borderRadius: 8, padding: "12px", color: "#1A1A1A", fontFamily: FONT_DISPLAY, fontSize: 17, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer", marginTop: 4 }}>
          Save Equipment
        </button>

        <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.hazard, letterSpacing: 1, margin: "26px 0 10px" }}>RACE DAY</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: C.textDim, marginBottom: 12, lineHeight: 1.5 }}>
          {raceDate
            ? `Program is set to ${programWeeks} weeks total, taper landing on race week, aligned to ${new Date(raceDate).toLocaleDateString()}.`
            : "Set your actual race date and the program reshapes itself around it — same phases, same order, just fitted to however many weeks you've actually got, so your peak and taper land in the right place."}
        </div>
        <input type="date" value={localRaceDate} onChange={(e) => setLocalRaceDate(e.target.value)}
          style={{ width: "100%", background: C.bgCard, border: `1px solid ${C.line}`, borderRadius: 6, padding: "10px 12px", color: C.text, fontFamily: FONT_MONO, fontSize: 16, boxSizing: "border-box", outline: "none", colorScheme: "dark", marginBottom: 8 }} />
        <button onClick={() => localRaceDate && onSetRaceDay(localRaceDate)} style={{ width: "100%", background: C.hazard, border: "none", borderRadius: 8, padding: "12px", color: "#1A1A1A", fontFamily: FONT_DISPLAY, fontSize: 17, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>
          {raceDate ? "Update Race Day" : "Set Race Day"}
        </button>

        <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.hazard, letterSpacing: 1, margin: "26px 0 10px" }}>NEW HYROX BLOCK</div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: C.textDim, marginBottom: 12, lineHeight: 1.5 }}>
          Starts a fresh 4-day singles build (Hyrox #2) from your start date to race day. A backup file downloads first, your old logs are archived in this browser, and Week 1 starts clean. Your 1RMs and equipment stay.
        </div>
        <label style={{ fontFamily: FONT_BODY, fontSize: 14, color: C.text, fontWeight: 600, display: "block", marginBottom: 4 }}>Block start (a Monday)</label>
        <input type="date" value={newStart} onChange={(e) => setNewStart(e.target.value)}
          style={{ width: "100%", background: C.bgCard, border: `1px solid ${C.line}`, borderRadius: 6, padding: "10px 12px", color: C.text, fontFamily: FONT_MONO, fontSize: 16, boxSizing: "border-box", outline: "none", colorScheme: "dark", marginBottom: 8 }} />
        <label style={{ fontFamily: FONT_BODY, fontSize: 14, color: C.text, fontWeight: 600, display: "block", marginBottom: 4 }}>Race day</label>
        <input type="date" value={newRace} onChange={(e) => setNewRace(e.target.value)}
          style={{ width: "100%", background: C.bgCard, border: `1px solid ${C.line}`, borderRadius: 6, padding: "10px 12px", color: C.text, fontFamily: FONT_MONO, fontSize: 16, boxSizing: "border-box", outline: "none", colorScheme: "dark", marginBottom: 8 }} />
        <button onClick={() => onStartNewBlock(newStart, newRace)} style={{ width: "100%", background: C.hazard, border: "none", borderRadius: 8, padding: "12px", color: "#1A1A1A", fontFamily: FONT_DISPLAY, fontSize: 17, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>
          Start New Hyrox Block
        </button>

        <div style={{ fontFamily: FONT_MONO, fontSize: 14, color: C.textFaint, letterSpacing: 1, margin: "26px 0 10px" }}>PROGRAM</div>
        <button onClick={onReset} style={{ width: "100%", background: "none", border: `1px solid ${C.hazard}`, borderRadius: 8, padding: "12px", color: C.hazard, fontFamily: FONT_DISPLAY, fontSize: 17, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>
          Reset Program
        </button>

        <button onClick={onClose} style={{ width: "100%", background: "none", border: "none", color: C.textDim, fontFamily: FONT_MONO, fontSize: 15, padding: "16px 0 0", cursor: "pointer" }}>Close</button>
      </div>
    </div>
  );
}

function App() {
  const [profile, setProfile] = useState(undefined);
  const [logs, setLogs] = useState({});
  const [timerLogs, setTimerLogs] = useState([]);
  const [runLogs, setRunLogs] = useState([]);
  const [equipment, setEquipment] = useState(DEFAULT_EQUIPMENT);
  const [template, setTemplate] = useState("default");
  const [week, setWeek] = useState(1);
  const [tab, setTab] = useState("program");
  const [activeDay, setActiveDay] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [timerContext, setTimerContext] = useState(null);
  const [raceDate, setRaceDate] = useState(null);
  const [programWeeksState, setProgramWeeksState] = useState(BASE_PROGRAM_WEEKS);
  const [blockStart, setBlockStart] = useState(null);
  const engine = useTimerEngine();
  useWakeLock();

  useEffect(() => {
    (async () => {
      const p = await loadKey("profile", null);
      const l = await loadKey("logs", {});
      const tl = await loadKey("timerLogs", []);
      const rl = await loadKey("runLogs", []); // added later: older phones have no runLogs yet, so this falls back to []
      const eq = await loadKey("equipment", DEFAULT_EQUIPMENT);
      const tmpl = await loadKey("template", "default");
      const wk = await loadKey("currentWeek", 1);
      const rd = await loadKey("raceDate", null);
      const pw = await loadKey("programWeeks", BASE_PROGRAM_WEEKS);
      const bs = await loadKey("blockStart", null);
      setProgramLength(pw || BASE_PROGRAM_WEEKS); // must happen before any component reads PHASES
      setProfile(p); setLogs(l || {}); setTimerLogs(tl || []); setRunLogs(Array.isArray(rl) ? rl : []); setEquipment({ ...DEFAULT_EQUIPMENT, ...(eq || {}) }); setTemplate(tmpl || "default"); setWeek(wk || 1);
      setRaceDate(rd || null); setProgramWeeksState(pw || BASE_PROGRAM_WEEKS); setBlockStart(bs || null);
    })();
  }, []);

  const handleSetRaceDay = async (dateStr) => {
    const race = new Date(dateStr);
    const today = new Date();
    const daysUntil = Math.ceil((race - today) / 86400000);
    const weeksUntil = Math.max(1, Math.ceil(daysUntil / 7));
    const newTotal = Math.max(week, (week - 1) + weeksUntil);
    setProgramLength(newTotal);
    setProgramWeeksState(newTotal);
    setRaceDate(dateStr);
    await saveKey("raceDate", dateStr);
    await saveKey("programWeeks", newTotal);
    setShowSettings(false);
    window.alert(`Program set to ${newTotal} weeks total — your taper now lands on race week, aligned to ${race.toLocaleDateString()}.`);
  };

  const handleStartNewBlock = async (startStr, raceStr) => {
    if (!startStr || !raceStr) { window.alert("Pick both a block start date and a race date."); return; }
    const days = Math.round((new Date(raceStr) - new Date(startStr)) / 86400000);
    if (days < 49) { window.alert("That's under 8 weeks between start and race day. Pick a start date at least 8 weeks before the race."); return; }
    if (!window.confirm("Start the new Hyrox block? A backup file downloads first, your current logs are archived in this browser, and Week 1 starts fresh. Your 1RMs and equipment stay.")) return;
    handleExportData();
    const total = Math.floor(days / 7) + 1;
    const arch = await loadKey("archive", []);
    arch.push({ archivedAt: new Date().toISOString(), template, raceDate, programWeeks: programWeeksState, logs });
    await saveKey("archive", arch);
    setProgramLength(total);
    setProgramWeeksState(total); setRaceDate(raceStr); setBlockStart(startStr); setTemplate("hyrox2");
    setLogs({}); setWeek(1); setActiveDay(null);
    await saveKey("logs", {}); await saveKey("currentWeek", 1); await saveKey("template", "hyrox2");
    await saveKey("raceDate", raceStr); await saveKey("programWeeks", total); await saveKey("blockStart", startStr);
    setShowSettings(false);
    window.alert(`New block set: ${total} weeks, Week 1 starts ${new Date(startStr).toLocaleDateString()}, race day ${new Date(raceStr).toLocaleDateString()}.`);
  };

  const updateWeek = useCallback((w) => {
    setWeek(w);
    saveKey("currentWeek", w);
  }, []);

  const handleOnboard = async (p) => { setProfile(p); await saveKey("profile", p); };
  const handleReset = async () => {
    if (!window.confirm("Reset your program? This clears your 1RMs, logged sessions and runs.")) return;
    setProfile(null); setLogs({}); setTimerLogs([]); setRunLogs([]);
    await saveKey("profile", null); await saveKey("logs", {}); await saveKey("timerLogs", []); await saveKey("runLogs", []);
    setShowSettings(false);
  };
  const handleSaveEquipment = async (eq) => {
    setEquipment(eq);
    await saveKey("equipment", eq);
    setShowSettings(false);
  };
  const handleSaveTemplate = async (tmpl) => {
    setTemplate(tmpl);
    await saveKey("template", tmpl);
    setShowSettings(false);
  };
  const handleSaveOneRMs = async (rms) => {
    setProfile((p) => {
      const next = { ...p, ...rms };
      saveKey("profile", next);
      return next;
    });
    setShowSettings(false);
  };

  const handleExportData = () => {
    const data = { profile, logs, timerLogs, runLogs, equipment, template, currentWeek: week, raceDate, programWeeks: programWeeksState, blockStart, exportedAt: new Date().toISOString(), appVersion: "my-trainer-v1" };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `my-trainer-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportData = async (data) => {
    if (!data || typeof data !== "object") { window.alert("That file doesn't look like a valid My Trainer backup."); return; }
    if (!window.confirm("Import this backup? This will overwrite your current profile, logs, and settings.")) return;
    if (data.profile) { setProfile(data.profile); await saveKey("profile", data.profile); }
    if (data.logs) { setLogs(data.logs); await saveKey("logs", data.logs); }
    if (data.timerLogs) { setTimerLogs(data.timerLogs); await saveKey("timerLogs", data.timerLogs); }
    // Older backups have no runLogs: leave the runs already on this phone alone.
    if (Array.isArray(data.runLogs)) { setRunLogs(data.runLogs); await saveKey("runLogs", data.runLogs); }
    if (data.equipment) { const eq = { ...DEFAULT_EQUIPMENT, ...data.equipment }; setEquipment(eq); await saveKey("equipment", eq); }
    if (data.template) { setTemplate(data.template); await saveKey("template", data.template); }
    if (data.currentWeek) { setWeek(data.currentWeek); await saveKey("currentWeek", data.currentWeek); }
    if (data.programWeeks) { setProgramLength(data.programWeeks); setProgramWeeksState(data.programWeeks); await saveKey("programWeeks", data.programWeeks); }
    if (data.raceDate) { setRaceDate(data.raceDate); await saveKey("raceDate", data.raceDate); }
    if (data.blockStart) { setBlockStart(data.blockStart); await saveKey("blockStart", data.blockStart); }
    setShowSettings(false);
    window.alert("Backup restored.");
  };

  const saveEntry = useCallback((exId, entry) => {
    setLogs((prev) => {
      const wk = wKey(week);
      const day = prev[wk] || { week, entries: {} };
      const next = { ...prev, [wk]: { ...day, entries: { ...day.entries, [exId]: entry } } };
      saveKey("logs", next);
      return next;
    });
  }, [week]);

  const saveDayMeta = useCallback((dayKey, patch) => {
    setLogs((prev) => {
      const wk = wKey(week);
      const day = prev[wk] || { week, entries: {}, days: {} };
      const days = { ...(day.days || {}), [dayKey]: { ...(day.days?.[dayKey] || {}), ...patch } };
      const next = { ...prev, [wk]: { ...day, days } };
      saveKey("logs", next);
      return next;
    });
  }, [week]);

  // Runs live in their own list (not inside logs), so they survive "Start new block".
  // Saving a run with an id that already exists replaces it instead of adding a duplicate.
  const saveRun = useCallback((run) => {
    setRunLogs((prev) => {
      const next = prev.some((r) => r.id === run.id) ? prev.map((r) => (r.id === run.id ? run : r)) : [...prev, run];
      saveKey("runLogs", next);
      return next;
    });
  }, []);
  const removeRun = useCallback((id) => {
    setRunLogs((prev) => {
      const next = prev.filter((r) => r.id !== id);
      saveKey("runLogs", next);
      return next;
    });
  }, []);

  const onLogTimerResult = (result) => {
    const ctx = timerContext;
    setTimerLogs((prev) => {
      const next = [...prev, { ...result, week: ctx?.week || week }];
      saveKey("timerLogs", next);
      return next;
    });
    // Timed from inside a day? Attach the result to that day too, so it shows on the day screen.
    if (ctx?.dayKey) {
      setLogs((prev) => {
        const wk = wKey(ctx.week || week);
        const day = prev[wk] || { week: ctx.week || week, entries: {}, days: {} };
        const cur = day.days?.[ctx.dayKey] || {};
        const timed = [...(cur.timedResults || []), { label: result.label, mode: result.mode, result: result.result, elapsedSeconds: result.elapsedSeconds, rounds: result.rounds, reps: result.reps, date: result.date, kind: ctx.kind || "cond" }];
        const next = { ...prev, [wk]: { ...day, days: { ...(day.days || {}), [ctx.dayKey]: { ...cur, timedResults: timed } } } };
        saveKey("logs", next);
        return next;
      });
    }
    setTimerContext(null);
    setTab("program");
  };

  // Jumps to the Timer tab pre-loaded with the workout you were looking at,
  // so you can see the moves while the clock runs instead of flipping tabs.
  const onTimeWorkout = (title, items, meta) => {
    primeAudio(); // this tap is a real gesture — prime audio right here too
    setTimerContext({ title, items, ...(meta || {}) });
    if (!engine.running) engine.setCfg((c) => ({ ...c, mode: "amrap", amrapMinutes: 12 }));
    setTab("timer");
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: FONT_BODY }}>
      <style>{`
        @import url('${FONT_IMPORT_URL}');
        * { box-sizing: border-box; }
        body { margin: 0; }
        input[type=number]::-webkit-inner-spin-button { opacity: 1; }
      `}</style>
      {profile === undefined ? (
        <div style={{ padding: 60, textAlign: "center" }}>
          <img src={APP_ICON} alt="My Trainer" style={{ width: 64, height: 64, borderRadius: 14, marginBottom: 14 }} />
          <div style={{ color: C.textFaint, fontFamily: FONT_MONO, fontSize: 16 }}>Loading…</div>
        </div>
      ) : !profile ? (
        <Onboarding onComplete={handleOnboard} />
      ) : (
        <>
          {tab === "program" && (
            <ProgramTab profile={profile} logs={logs} equipment={equipment} template={template} saveEntry={saveEntry} saveDayMeta={saveDayMeta} week={week} setWeek={updateWeek} engine={engine} onOpenTimer={() => setTab("timer")} onTimeWorkout={onTimeWorkout} activeDay={activeDay} setActiveDay={setActiveDay} blockStart={blockStart} runLogs={runLogs} saveRun={saveRun} removeRun={removeRun} />
          )}
          {tab === "timer" && <TimerTab engine={engine} onLogResult={onLogTimerResult} context={timerContext} onClearContext={() => setTimerContext(null)} />}
          {tab === "log" && <LogTab logs={logs} timerLogs={timerLogs} runLogs={runLogs} />}
          <TabBar tab={tab} setTab={setTab} timerActive={engine.running} />
          <button onClick={() => setShowSettings(true)} title="Settings" style={{ position: "fixed", top: "calc(env(safe-area-inset-top) + 14px)", right: 14, background: C.bgRaised, border: `1px solid ${C.line}`, borderRadius: 8, width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: 25 }}>
            <Settings size={16} color={C.textFaint} />
          </button>
          {showSettings && <SettingsModal equipment={equipment} onSaveEquipment={handleSaveEquipment} template={template} onSaveTemplate={handleSaveTemplate} profile={profile} onSaveOneRMs={handleSaveOneRMs} raceDate={raceDate} programWeeks={programWeeksState} currentWeek={week} onSetRaceDay={handleSetRaceDay} onStartNewBlock={handleStartNewBlock} blockStart={blockStart} onExportData={handleExportData} onImportData={handleImportData} onReset={handleReset} onClose={() => setShowSettings(false)} />}
        </>
      )}
    </div>
  );
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error("My Trainer crashed:", error, info);
  }
  render() {
    if (this.state.error) {
      const msg = this.state.error && this.state.error.message ? this.state.error.message : String(this.state.error);
      return (
        <div style={{ minHeight: "100vh", background: "#17191A", padding: "calc(env(safe-area-inset-top) + 30px) 20px 30px", fontFamily: "'Work Sans', sans-serif" }}>
          <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 24, color: "#FF5A1F", textTransform: "uppercase", marginBottom: 12 }}>Something broke</div>
          <div style={{ color: "#EDEBE6", fontSize: 14, lineHeight: 1.5, marginBottom: 20, fontFamily: "'JetBrains Mono', monospace", whiteSpace: "pre-wrap" }}>{msg}</div>
          <button onClick={() => this.setState({ error: null })} style={{ background: "#FF5A1F", border: "none", borderRadius: 8, padding: "12px 20px", color: "#1A1A1A", fontFamily: "'Oswald', sans-serif", fontSize: 15, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer" }}>
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const _root = ReactDOM.createRoot(document.getElementById("root"));
_root.render(<ErrorBoundary><App /></ErrorBoundary>);
