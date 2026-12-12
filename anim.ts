import { interpolate, spring } from "remotion";
import { EASE, SPRING } from "./theme";

const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0→1 র‍্যাম্প (frame, শুরু, দৈর্ঘ্য) */
export const ramp = (
  frame: number,
  start: number,
  dur: number,
  easing: (t: number) => number = EASE.out,
) => interpolate(frame, [start, start + dur], [0, 1], { ...CL, easing });

/** স্প্রিং 0→1 (negative হলে 0) */
export const pop = (
  frame: number,
  fps: number,
  start: number,
  config: { damping?: number; stiffness?: number; mass?: number } = SPRING.pop,
) => spring({ frame: Math.max(0, frame - start), fps, config });

export const lerp = (p: number, a: number, b: number) => a + (b - a) * p;
