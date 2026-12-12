import React, { useEffect, useState } from "react";
import {
  continueRender,
  delayRender,
  getRemotionEnvironment,
  staticFile,
} from "remotion";
import { Audio } from "@remotion/media";
import { PREVIEW_VOICEOVER } from "../config";

/**
 * public/voiceover.mp3 থাকলে Studio প্রিভিউতে বাজে, না থাকলে নীরবে বাদ।
 * MP4 রেন্ডারে সবসময় বন্ধ (ডিফল্ট)।
 */
export const PreviewAudio: React.FC = () => {
  const [available, setAvailable] = useState(false);
  const [handle] = useState(() => delayRender("voiceover check"));

  useEffect(() => {
    if (!PREVIEW_VOICEOVER || getRemotionEnvironment().isRendering) {
      continueRender(handle);
      return;
    }
    fetch(staticFile("voiceover.mp3"), { method: "HEAD" })
      .then((r) => {
        const type = r.headers.get("content-type") ?? "";
        setAvailable(r.ok && !type.includes("text/html"));
      })
      .catch(() => setAvailable(false))
      .finally(() => continueRender(handle));
  }, [handle]);

  if (!available) return null;
  return <Audio src={staticFile("voiceover.mp3")} volume={1} />;
};
