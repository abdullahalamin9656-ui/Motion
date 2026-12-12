import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { lerp, pop, ramp } from "../anim";
import { FullBleed } from "../components/Cards";
import { useCueFrame, useScene } from "../components/SceneContext";
import { gradientText, textBase, Words } from "../components/Words";
import { COLORS, EASE, FONT, SPRING } from "../theme";

/** সিন ১ — হুক (Kinetic Typography + জ্বলন্ত প্রশ্নচিহ্ন) */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { duration } = useScene();
  const c1 = useCueFrame(1);
  const c2 = useCueFrame(2);

  const zoom = interpolate(frame, [0, duration], [1.02, 1.14], { extrapolateRight: "clamp" });
  const qPop = pop(frame, fps, c1 + 4, SPRING.pop);
  const float = Math.sin(frame * 0.05) * 14;
  const glow = 0.75 + 0.25 * Math.sin(frame * 0.09);
  const dim = ramp(frame, c2, 14);

  const gold = gradientText();
  return (
    <AbsoluteFill>
      <FullBleed file="hall-windows" zoom={zoom} opacity={0.55} />

      {/* প্রশ্নচিহ্ন (কালো ব্যাকগ্রাউন্ড screen-blend-এ মিলিয়ে যায়) */}
      <div
        style={{
          position: "absolute",
          left: 1090,
          top: 120,
          width: 700,
          height: 840,
          opacity: qPop,
          scale: String(0.6 + 0.4 * qPop),
          translate: `0px ${float}px`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: -80,
            borderRadius: 999,
            background: `radial-gradient(circle, ${COLORS.heroGlow} 0%, transparent 65%)`,
            opacity: 0.55 * glow,
          }}
        />
        <Img
          src={staticFile("images/question-mark.png")}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>

      {/* বাঁ দিকে টেক্সট */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 0,
          bottom: 0,
          width: 1000,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 26,
        }}
      >
        <div style={{ opacity: lerp(dim, 1, 0.62) }}>
          <Words text="একবার ভেবে দেখুন!" start={c1} fontSize={138} mode="pop" stagger={5} />
        </div>
        <div style={{ ...textBase, fontSize: 72, color: COLORS.accent, fontWeight: FONT.weightMid, opacity: ramp(frame, c2, 12), translate: `0px ${(1 - ramp(frame, c2, 16)) * 24}px` }}>
          আপনার জীবনের
        </div>
        <Words
          text="কত ভুল, কত গুনাহ!"
          start={c2 + 8}
          fontSize={112}
          mode="pop"
          stagger={6}
          wordStyles={{ 0: gold, 1: gold, 2: gold, 3: gold }}
        />
      </div>
    </AbsoluteFill>
  );
};
