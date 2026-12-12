import React from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { alpha, COLORS } from "../theme";

const PARTICLES = Array.from({ length: 46 }, (_, i) => ({
  x: random(`x${i}`) * 100,
  y: random(`y${i}`) * 100,
  r: 2 + random(`r${i}`) * 5,
  speed: 0.5 + random(`s${i}`) * 1.1,
  phase: random(`p${i}`) * Math.PI * 2,
}));

/** সারা ভিডিওতে একটানা ব্যাকগ্রাউন্ড: গ্রেডিয়েন্ট + ইসলামিক স্টার প্যাটার্ন + ভাসমান আলোকণা */
export const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const drift = (frame * 0.18) % 160;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 60% at 50% 40%, ${COLORS.bgLift} 0%, ${COLORS.bg} 55%, ${COLORS.bgDeep} 100%)`,
        }}
      />
      <svg width={width} height={height} style={{ position: "absolute", inset: 0, opacity: 0.1 }}>
        <defs>
          <pattern
            id="star"
            width="160"
            height="160"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${drift} ${drift * 0.6})`}
          >
            <g fill="none" stroke={COLORS.hero} strokeWidth="1.6">
              <rect x="40" y="40" width="80" height="80" />
              <rect x="40" y="40" width="80" height="80" transform="rotate(45 80 80)" />
              <circle cx="80" cy="80" r="14" />
            </g>
          </pattern>
        </defs>
        <rect width={width} height={height} fill="url(#star)" />
      </svg>
      {PARTICLES.map((p, i) => {
        const y = (p.y - frame * p.speed * 0.06 + 100) % 100;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(frame * 0.03 * p.speed + p.phase));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${y}%`,
              width: p.r,
              height: p.r,
              borderRadius: 999,
              background: COLORS.heroLight,
              opacity: tw * 0.5,
              boxShadow: `0 0 ${p.r * 3}px ${COLORS.heroGlow}`,
            }}
          />
        );
      })}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 90% 80% at 50% 50%, transparent 55%, ${alpha(COLORS.bgDeep, 0.75)} 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
