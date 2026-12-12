import React, { createContext, useContext } from "react";
import { LEAD_IN } from "../config";
import { cueStart, Scene } from "../timeline";

const Ctx = createContext<Scene | null>(null);

export const SceneProvider: React.FC<{ scene: Scene; children: React.ReactNode }> = ({
  scene,
  children,
}) => <Ctx.Provider value={scene}>{children}</Ctx.Provider>;

export const useScene = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("useScene must be inside SceneProvider");
  return s;
};

/** cue n-র ভিজ্যুয়াল সিনের কোন লোকাল ফ্রেমে শুরু হবে (কথার LEAD_IN ফ্রেম আগে) */
export const useCueFrame = (n: number) => {
  const s = useScene();
  return Math.max(0, cueStart(n) - s.from - LEAD_IN);
};
