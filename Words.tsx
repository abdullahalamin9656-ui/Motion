import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { pop, ramp } from "../anim";
import { COLORS, EASE, FONT, GRADIENTS, SPRING, STAGGER } from "../theme";

/** বাংলা নিয়ম: শব্দ-বিভাজন শুধু স্পেসে, কখনো অক্ষর ধরে নয়; letterSpacing 0 */
export const textBase: React.CSSProperties = {
  fontFamily: FONT.bn,
  fontWeight: FONT.weightHeavy,
  letterSpacing: 0,
  lineHeight: 1.42,
  color: COLORS.text,
};

export const gradientText = (g: string = GRADIENTS.hero): React.CSSProperties => ({
  backgroundImage: g,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  WebkitTextFillColor: "transparent",
  paddingBottom: "0.08em",
});

type WordsProps = {
  text: string;
  /** সিনের লোকাল ফ্রেমে শুরু */
  start: number;
  fontSize: number;
  stagger?: number;
  align?: "flex-start" | "center" | "flex-end";
  mode?: "rise" | "pop";
  style?: React.CSSProperties;
  /** শব্দের নম্বর (০ থেকে) → আলাদা স্টাইল */
  wordStyles?: Record<number, React.CSSProperties>;
};

/** ওয়ার্ড-বাই-ওয়ার্ড স্ট্যাগার্ড এন্ট্রি */
export const Words: React.FC<WordsProps> = ({
  text,
  start,
  fontSize,
  stagger = STAGGER,
  align = "flex-start",
  mode = "rise",
  style,
  wordStyles = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  return (
    <div
      style={{
        ...textBase,
        fontSize,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align,
        columnGap: fontSize * 0.26,
        ...style,
      }}
    >
      {words.map((w, i) => {
        const s = start + i * stagger;
        const p = mode === "pop" ? pop(frame, fps, s, SPRING.pop) : ramp(frame, s, 18, EASE.out);
        const o = ramp(frame, s, 10, EASE.out);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: o,
              translate: `0px ${(1 - p) * fontSize * 0.45}px`,
              scale: mode === "pop" ? String(0.7 + 0.3 * p) : "1",
              ...wordStyles[i],
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/** বাঁ→ডানে লাইন মাস্ক রিভিল */
export const MaskLine: React.FC<{
  text: string;
  start: number;
  fontSize: number;
  dur?: number;
  style?: React.CSSProperties;
}> = ({ text, start, fontSize, dur = 22, style }) => {
  const frame = useCurrentFrame();
  const p = ramp(frame, start, dur, EASE.out);
  return (
    <div
      style={{
        ...textBase,
        fontSize,
        clipPath: `inset(-20% ${(1 - p) * 100}% -20% 0)`,
        translate: `${(1 - p) * -30}px 0px`,
        opacity: Math.min(1, p * 3),
        ...style,
      }}
    >
      {text}
    </div>
  );
};

/** শব্দের পেছনে হাইলাইট সুইপ */
export const Sweep: React.FC<{
  children: React.ReactNode;
  start: number;
  fontSize: number;
  dur?: number;
  color?: string;
}> = ({ children, start, fontSize, dur = 16, color = COLORS.heroSoft }) => {
  const frame = useCurrentFrame();
  const p = ramp(frame, start, dur, EASE.out);
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span
        style={{
          position: "absolute",
          left: -fontSize * 0.14,
          right: -fontSize * 0.14,
          top: "30%",
          bottom: "8%",
          borderRadius: fontSize * 0.18,
          background: color,
          transformOrigin: "left center",
          scale: `${p} 1`,
        }}
      />
      <span style={{ position: "relative" }}>{children}</span>
    </span>
  );
};
