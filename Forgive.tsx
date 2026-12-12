import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { pop, ramp } from "../anim";
import { ImageCard } from "../components/Cards";
import { useCueFrame, useScene } from "../components/SceneContext";
import { gradientText, MaskLine, Sweep, textBase, Words } from "../components/Words";
import { COLORS, EASE, FONT, SPRING } from "../theme";

/** সিন ২ — ক্ষমা চান (Glossy ছবি-কার্ড + Kinetic টেক্সট) */
export const Forgive: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { duration } = useScene();
  const c = useCueFrame(3);

  const cardP = pop(frame, fps, c, SPRING.snappy);
  const zoom = interpolate(frame, [0, duration], [1.02, 1.12], { extrapolateRight: "clamp" });
  const floatY = Math.sin(frame * 0.045) * 10;
  const flare = 0.5 + 0.5 * Math.sin(frame * 0.07);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 150,
          top: 100,
          opacity: ramp(frame, c, 12),
          translate: `${(1 - cardP) * -160}px ${floatY}px`,
          rotate: `${(1 - cardP) * -4}deg`,
        }}
      >
        <ImageCard file="dua-hands" width={760} height={880} zoom={zoom} />
        <div
          style={{
            position: "absolute",
            left: 60,
            bottom: -26,
            width: 640,
            height: 60,
            borderRadius: 999,
            background: COLORS.heroGlow,
            filter: "blur(40px)",
            opacity: 0.35 + 0.25 * flare,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: 1000,
          right: 100,
          top: 0,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 8,
        }}
      >
        <MaskLine text="সবকিছুর জন্য" start={c + 2} fontSize={72} style={{ color: COLORS.accent, fontWeight: FONT.weightMid }} />
        <MaskLine text="আল্লাহর কাছে" start={c + 24} fontSize={112} />
        <div style={{ marginTop: 6 }}>
          <Sweep start={c + 78} fontSize={190} dur={18}>
            <Words
              text="ক্ষমা চান"
              start={c + 58}
              fontSize={190}
              mode="pop"
              stagger={6}
              wordStyles={{ 0: gradientText(), 1: gradientText() }}
            />
          </Sweep>
        </div>
      </div>
    </AbsoluteFill>
  );
};
