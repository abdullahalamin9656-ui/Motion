import { FPS, LEAD_IN } from "./config";
import { SRT } from "./script";

export type Cue = { index: number; start: number; end: number; text: string };

const toMs = (t: string) => {
  const m = t.trim().match(/(\d+):(\d+):(\d+)[,.](\d+)/);
  if (!m) throw new Error(`Bad SRT time: ${t}`);
  return +m[1] * 3600000 + +m[2] * 60000 + +m[3] * 1000 + +m[4];
};

export const parseSrt = (src: string): Cue[] =>
  src
    .replace(/\r\n/g, "\n")
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block.split("\n");
      const index = parseInt(lines[0], 10);
      const [a, b] = lines[1].split("-->");
      return {
        index,
        start: Math.round((toMs(a) / 1000) * FPS),
        end: Math.round((toMs(b) / 1000) * FPS),
        text: lines.slice(2).join("\n"),
      };
    });

export const CUES = parseSrt(SRT);
export const TOTAL_FRAMES = CUES[CUES.length - 1].end;

const cue = (n: number) => {
  const c = CUES.find((x) => x.index === n);
  if (!c) throw new Error(`Cue ${n} not found`);
  return c;
};
/** cue শুরুর পরম ফ্রেম */
export const cueStart = (n: number) => cue(n).start;
export const cueEnd = (n: number) => cue(n).end;

// ---- সিন: প্রতিটির সীমা cue-র সীমা থেকে ----
export type SceneDef = { id: string; firstCue: number; lastCue: number };

export const SCENE_DEFS: SceneDef[] = [
  { id: "hook", firstCue: 1, lastCue: 2 },
  { id: "forgive", firstCue: 3, lastCue: 3 },
  { id: "carousel", firstCue: 4, lastCue: 6 },
  { id: "return", firstCue: 7, lastCue: 7 },
  { id: "arabic", firstCue: 8, lastCue: 9 },
  { id: "habit", firstCue: 10, lastCue: 10 },
  { id: "amin", firstCue: 11, lastCue: 11 },
];

const PRE = LEAD_IN + 1; // সিন কথার একটু আগে শুরু হয়
export const TRANSITION = 10; // ক্রসফেডের ফ্রেম

export type Scene = SceneDef & {
  from: number;
  duration: number;
  startAbs: number; // প্রথম cue শুরু
  endAbs: number; // শেষ cue শেষ
};

export const SCENES: Scene[] = SCENE_DEFS.map((d, i) => {
  const startAbs = cueStart(d.firstCue);
  const endAbs = cueEnd(d.lastCue);
  const from = Math.max(0, startAbs - PRE);
  const isLast = i === SCENE_DEFS.length - 1;
  const to = isLast ? endAbs : endAbs + (TRANSITION - PRE);
  return { ...d, from, duration: to - from, startAbs, endAbs };
});
