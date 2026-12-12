import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { lerp, pop, ramp } from "../anim";
import { FullBleed } from "../components/Cards";
import { useCueFrame, useScene } from "../components/SceneContext";
import { gradientText, Words } from "../components/Words";
import { COLORS, EASE, SPRING } from "../theme";

const CX = 960;
const CY = 540;
const SIZE = 740;

/** সিন ৫ — আরবি ক্যালিগ্রাফি (হিরো) → বাংলা অর্থ */
export const Arabic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { duration } = useScene();
  const c8 = useCueFrame(8);
  const c9 = useCueFrame(9);

  const reveal = pop(frame, fps, c8 + 2, SPRING.soft);
  const shift = ramp(frame, c9 - 6, 28, EASE.inOut);
  const breathe = 1 + 0.015 * Math.sin(frame * 0.06);
  const zoom = interpolate(frame, [0, duration], [1.02, 1.1], { extrapolateRight: "clamp" });

  const x = lerp(shift, 0, -430);
  const sc = lerp(shift, 1, 0.78) * (0.8 + 0.2 * reveal) * breathe;

  return (
    <AbsoluteFill>
      <FullBleed file="hall-pillars" zoom={zoom} opacity={0.32} blur={4} />

      {/* ছড়িয়ে পড়া বলয় */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {[0, 1, 2].map((k) => {
          const t = ((frame - c8 + k * 40) % 120) / 120;
          const r = 220 + t * 520;
          return (
            <circle
              key={k}
              cx={CX + x}
              cy={CY}
              r={r}
              fill="none"
              stroke={COLORS.hero}
              strokeWidth={2}
              opacity={(1 - t) * 0.28 * reveal}
            />
          );
        })}
      </svg>

      {/* ক্যালিগ্রাফি */}
      <div
        style={{
          position: "absolute",
          left: CX - SIZE / 2,
          top: CY - SIZE / 2,
          width: SIZE,
          height: SIZE,
          opacity: ramp(frame, c8, 16),
          translate: `${x}px 0px`,
          scale: String(sc),
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: -60,
            borderRadius: 999,
            background: `radial-gradient(circle, ${COLORS.heroGlow} 0%, transparent 62%)`,
            opacity: 0.6 + 0.2 * Math.sin(frame * 0.08),
          }}
        />
        <Img
          src={staticFile("images/istighfar-calligraphy.png")}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>

      {/* বাংলা অর্থ */}
      <div
        style={{
          position: "absolute",
          left: 1000,
          right: 110,
          top: 0,
          bottom: 0,
          display: "flex",
          alignItems: "center",
        }}
      >
        <Words
          text="আমি আল্লাহর কাছে ক্ষমা প্রার্থনা করছি।"
          start={c9 + 8}
          fontSize={108}
          stagger={5}
          wordStyles={{
            3: gradientText(),
            4: gradientText(),
            5: gradientText(),
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
