import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TRANSITION } from "../timeline";
import { EASE } from "../theme";
import { useScene } from "./SceneContext";

const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** সিনের প্রবেশ ও প্রস্থানের ক্রসফেড */
export const SceneShell: React.FC<{ children: React.ReactNode; isFirst?: boolean }> = ({
  children,
  isFirst,
}) => {
  const frame = useCurrentFrame();
  const { duration } = useScene();
  const enter = isFirst
    ? 1
    : interpolate(frame, [0, TRANSITION], [0, 1], { ...CL, easing: EASE.out });
  const exit = interpolate(frame, [duration - TRANSITION, duration], [1, 0], {
    ...CL,
    easing: EASE.inOut,
  });
  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(enter, exit),
        scale: String(0.985 + 0.015 * enter + 0.02 * (1 - exit)),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
