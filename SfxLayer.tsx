import React from "react";
import { Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { sfxFrames, SFX_EVENTS } from "../sfx";

/** Studio প্রিভিউ ও রেন্ডার, দুই জায়গাতেই SFX বাজে */
export const SfxLayer: React.FC = () => (
  <>
    {SFX_EVENTS.map((e, i) => (
      <Sequence key={i} from={e.frame} durationInFrames={sfxFrames(e)} layout="none">
        <Audio src={staticFile(`sfx/${e.name}.wav`)} volume={e.volume} playbackRate={e.rate ?? 1} />
      </Sequence>
    ))}
  </>
);
