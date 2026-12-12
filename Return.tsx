import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { lerp, pop, ramp } from "../anim";
import { useCueFrame, useScene } from "../components/SceneContext";
import { gradientText, textBase, Words } from "../components/Words";
import { COLORS, EASE, FONT, GRADIENTS, SPRING } from "../theme";

/** সিন ৪ — Before/After স্প্লিট: হতাশা → ফিরে আসা */
export const Return: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { duration } = useScene();
  const c = useCueFrame(7);
  const slideAt = c + 68;

  const panel = ramp(frame, slideAt, 26, EASE.inOut);
  const divider = ramp(frame, slideAt - 6, 20);
  const zoom = interpolate(frame, [slideAt, duration], [1.02, 1.12], { extrapolateRight: "clamp" });
  const leftDim = lerp(panel, 1, 0.5);

  return (
    <AbsoluteFill>
      {/* Before: বাঁ দিক */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 0,
          bottom: 0,
          width: 740,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 30,
          opacity: leftDim,
          filter: `grayscale(${panel * 0.7})`,
        }}
      >
        <Words text="গুনাহ হয়ে গেছে?" start={c} fontSize={118} stagger={6} />
        <Words
          text="হতাশ হবেন না,"
          start={c + 38}
          fontSize={86}
          mode="pop"
          stagger={6}
          style={{ color: COLORS.accent }}
          wordStyles={{ 0: { color: COLORS.accent }, 1: { color: COLORS.accent }, 2: { color: COLORS.accent } }}
        />
      </div>

      {/* ডিভাইডার */}
      <div
        style={{
          position: "absolute",
          left: 958,
          top: 540 - 540 * divider,
          width: 4,
          height: 1080 * divider,
          background: `linear-gradient(180deg, transparent, ${COLORS.hero}, transparent)`,
          boxShadow: `0 0 30px ${COLORS.heroGlow}`,
        }}
      />

      {/* After: ডান দিক */}
      <div style={{ position: "absolute", left: 960, top: 0, width: 960, height: 1080, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, translate: `${(1 - panel) * 960}px 0px` }}>
          <Img
            src={staticFile("images/quran-glow.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(zoom) }}
          />
          <div style={{ position: "absolute", inset: 0, background: GRADIENTS.scrim }} />
          <div
            style={{
              position: "absolute",
              left: 90,
              right: 70,
              bottom: 120,
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <Words text="আল্লাহর কাছে" start={slideAt + 14} fontSize={72} stagger={6} />
            <Words
              text="ফিরে আসুন"
              start={slideAt + 28}
              fontSize={150}
              mode="pop"
              stagger={7}
              wordStyles={{ 0: gradientText(), 1: gradientText() }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
