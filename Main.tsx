import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Backdrop } from "./components/Backdrop";
import { PreviewAudio } from "./components/PreviewAudio";
import { SceneProvider } from "./components/SceneContext";
import { SceneShell } from "./components/SceneShell";
import { SfxLayer } from "./components/SfxLayer";
import { Amin } from "./scenes/Amin";
import { Arabic } from "./scenes/Arabic";
import { Carousel } from "./scenes/Carousel";
import { Forgive } from "./scenes/Forgive";
import { Habit } from "./scenes/Habit";
import { Hook } from "./scenes/Hook";
import { Return } from "./scenes/Return";
import { SCENES } from "./timeline";
import { COLORS } from "./theme";

const COMPONENTS: Record<string, React.FC> = {
  hook: Hook,
  forgive: Forgive,
  carousel: Carousel,
  return: Return,
  arabic: Arabic,
  habit: Habit,
  amin: Amin,
};

export const Main: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
    <Backdrop />
    {SCENES.map((s, i) => {
      const Comp = COMPONENTS[s.id];
      return (
        <Sequence key={s.id} name={s.id} from={s.from} durationInFrames={s.duration}>
          <SceneProvider scene={s}>
            <SceneShell isFirst={i === 0}>
              <Comp />
            </SceneShell>
          </SceneProvider>
        </Sequence>
      );
    })}
    <SfxLayer />
    <PreviewAudio />
  </AbsoluteFill>
);
