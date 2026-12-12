import { Easing } from "remotion";
import { loadFont as loadBangla } from "@remotion/google-fonts/HindSiliguri";

// ===== রং: ইউজারের বাছাই করা স্কিম ২ — "মধ্যরাতের নীল ও সোনা" =====
const BASE = {
  bg: "#0A1230",
  hero: "#E3B65B",
  accent: "#7F9CF5",
  text: "#F4F1EA",
};

// ---- রং হেল্পার ----
const hexToRgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
};
export const alpha = (hex: string, a: number) => {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
};
export const mix = (h1: string, h2: string, t: number) => {
  const a = hexToRgb(h1);
  const b = hexToRgb(h2);
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * t));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

export const COLORS = {
  ...BASE,
  bgDeep: mix(BASE.bg, "#000000", 0.55),
  bgLift: mix(BASE.bg, BASE.accent, 0.16),
  heroLight: mix(BASE.hero, BASE.text, 0.45),
  heroSoft: alpha(BASE.hero, 0.22),
  heroGlow: alpha(BASE.hero, 0.5),
  accentSoft: alpha(BASE.accent, 0.22),
  textDim: alpha(BASE.text, 0.62),
  glass: alpha(BASE.text, 0.07),
  glassStrong: alpha(BASE.bg, 0.62),
  stroke: alpha(BASE.text, 0.16),
  strokeHero: alpha(BASE.hero, 0.55),
  shadow: alpha("#000000", 0.5),
};

export const GRADIENTS = {
  hero: `linear-gradient(100deg, ${COLORS.heroLight} 0%, ${COLORS.hero} 60%)`,
  accent: `linear-gradient(100deg, ${COLORS.text} 0%, ${COLORS.accent} 100%)`,
  scrim: `linear-gradient(180deg, ${alpha(BASE.bg, 0.15)} 0%, ${alpha(COLORS.bgDeep, 0.85)} 100%)`,
};

// ===== ফন্ট (@remotion/google-fonts, প্রথমবার ইন্টারনেট লাগে, এরপর ক্যাশ) =====
const bn = loadBangla();
export const FONT = {
  bn: `${bn.fontFamily}, "Noto Sans Bengali", "Siyam Rupali", sans-serif`,
  latin: `${bn.fontFamily}, system-ui, sans-serif`,
  weightHeavy: 700,
  weightMid: 600,
  weightBody: 500,
};

// ===== আকার, গোলাকার ভাব, ছায়া =====
export const RADIUS = { card: 44, pill: 999, small: 24 };
export const SHADOW = {
  card: `0 40px 90px ${COLORS.shadow}, 0 0 0 1.5px ${COLORS.stroke}`,
  glow: `0 0 80px ${COLORS.heroGlow}`,
};
export const SAFE = { x: 120, y: 90 };

// ===== মোশন-ব্যক্তিত্ব: নরম, মসৃণ, সংযত =====
export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  linear: Easing.linear,
};
export const SPRING = {
  soft: { damping: 200 },
  pop: { damping: 13, stiffness: 150, mass: 0.7 },
  snappy: { damping: 22, stiffness: 180, mass: 0.8 },
};
export const STAGGER = 4; // শব্দে শব্দে ব্যবধান (ফ্রেম)
