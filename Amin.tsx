import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { pop, ramp } from "../anim";
import { FullBleed, GlassCard } from "../components/Cards";
import { useCueFrame, useScene } from "../components/SceneContext";
import { gradientText, Words } from "../components/Words";
import { COLORS, SHADOW, SPRING } from "../theme";

/** সিন ৭ — সমাপ্তি: Statement Card + আমিন */
export const Amin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { duration } = useScene();
  const c = useCueFrame(11);

  const zoom = interpolate(frame, [0, duration], [1.1, 1.0], { extrapolateRight: "clamp" });
  const cardP = pop(frame, fps, c, SPRING.snappy);
  const glow = 0.6 + 0.4 * Math.sin(frame * 0.08);

  return (
    <AbsoluteFill>
      <FullBleed file="hall-windows" zoom={zoom} opacity={0.62} />
      <div
        style={{
          position: "absolute",
          left: 960 - 760,
          top: 210,
          width: 1520,
          height: 660,
          opacity: ramp(frame, c, 12),
          scale: String(0.9 + 0.1 * cardP),
          translate: `0px ${(1 - cardP) * 60}px`,
        }}
      >
        <GlassCard
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            boxShadow: `${SHADOW.card}, 0 0 ${60 + 40 * glow}px ${COLORS.heroSoft}`,
          }}
        >
          <Words text="আল্লাহ আমাদের সবাইকে ক্ষমা করুন।" start={c + 6} fontSize={116} align="center" stagger={5} />
          <Words
            text="আমিন"
            start={c + 82}
            fontSize={230}
            align="center"
            mode="pop"
            wordStyles={{ 0: gradientText() }}
          />
        </GlassCard>
      </div>
    </AbsoluteFill>
  );
};
