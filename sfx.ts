import { FPS, LEAD_IN } from "./config";
import { cueStart, SCENES } from "./timeline";

export type SfxName = "pop" | "click" | "whoosh" | "swipe" | "chime" | "thud";

// প্রতিটি ফাইলের দৈর্ঘ্য (সেকেন্ড), public/sfx/ থেকে
export const SFX_SECONDS: Record<SfxName, number> = {
  pop: 0.28,
  click: 0.15,
  whoosh: 0.5,
  swipe: 0.7,
  chime: 0.5,
  thud: 0.42,
};

export type SfxEvent = { name: SfxName; frame: number; volume: number; rate?: number };

const scene = (id: string) => {
  const s = SCENES.find((x) => x.id === id);
  if (!s) throw new Error(`scene ${id}`);
  return s;
};
/** cue n-র ভিজ্যুয়াল শুরুর পরম ফ্রেম (+ অফসেট) */
const vis = (n: number, offset = 0) => Math.max(0, cueStart(n) - LEAD_IN) + offset;

// সব সময় SRT/সিন টাইমলাইন থেকে হিসাব করা। অফসেটগুলো সিনের অ্যানিমেশন-ফ্রেমের সঙ্গে মেলানো।
export const SFX_EVENTS: SfxEvent[] = [
  // সিন ১ — হুক
  { name: "thud", frame: 0, volume: 0.3 },
  { name: "whoosh", frame: vis(2), volume: 0.22 },
  // সিন ২ — ক্ষমা চান
  { name: "swipe", frame: scene("forgive").from, volume: 0.22 },
  { name: "pop", frame: vis(3, 2), volume: 0.26 },
  // সিন ৩ — carousel
  { name: "swipe", frame: scene("carousel").from, volume: 0.2 },
  { name: "pop", frame: vis(4, 4), volume: 0.24 },
  { name: "click", frame: vis(4, 44), volume: 0.26, rate: 1.0 },
  { name: "pop", frame: vis(5), volume: 0.22, rate: 1.07 },
  { name: "click", frame: vis(5, 44), volume: 0.26, rate: 1.06 },
  { name: "pop", frame: vis(6), volume: 0.22, rate: 0.94 },
  { name: "click", frame: vis(6, 44), volume: 0.26, rate: 0.96 },
  // সিন ৪ — ফিরে আসুন (প্যানেল স্লাইড)
  { name: "swipe", frame: vis(7, 68), volume: 0.24 },
  // সিন ৫ — আরবি
  { name: "swipe", frame: scene("arabic").from, volume: 0.2 },
  { name: "chime", frame: vis(8, 4), volume: 0.28 },
  { name: "pop", frame: vis(9, 8), volume: 0.22, rate: 1.05 },
  // সিন ৬ — অভ্যাস
  { name: "swipe", frame: scene("habit").from, volume: 0.2 },
  { name: "pop", frame: vis(10, 30), volume: 0.24 },
  { name: "click", frame: vis(10, 110), volume: 0.28 },
  // সিন ৭ — সমাপ্তি
  { name: "swipe", frame: scene("amin").from, volume: 0.2 },
  { name: "chime", frame: vis(11, 84), volume: 0.28, rate: 0.96 },
];

export const sfxFrames = (e: SfxEvent) =>
  Math.ceil((SFX_SECONDS[e.name] / (e.rate ?? 1)) * FPS) + 2;
