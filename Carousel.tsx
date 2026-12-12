import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { pop, ramp } from "../anim";
import { GlassCard, ImageCard } from "../components/Cards";
import { useCueFrame } from "../components/SceneContext";
import { gradientText, Sweep, textBase, Words } from "../components/Words";
import { COLORS, EASE, FONT, RADIUS, SPRING } from "../theme";

const ITEMS = [
  { cue: 4, file: "prayer-silhouette", question: "মন খারাপ?" },
  { cue: 5, file: "rizq-lantern", question: "রিজিকের চিন্তা?" },
  { cue: 6, file: "mosque-garden", question: "জীবনে বরকত চান?" },
];
const ANSWER = "ইস্তেগফার করুন।";
const CARD_W = 960;
const CARD_H = 540;

/** সিন ৩ — 3D Carousel + কাউন্টার */
export const Carousel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = ITEMS.map((i) => useCueFrame(i.cue)); // eslint-disable-line react-hooks/rules-of-hooks

  const smooth = { damping: 24, stiffness: 90, mass: 1 };
  const pos =
    spring({ frame: Math.max(0, frame - c[1]), fps, config: smooth }) +
    spring({ frame: Math.max(0, frame - c[2]), fps, config: smooth });
  const enter = pop(frame, fps, c[0], SPRING.snappy);
  const active = Math.min(2, Math.round(pos));

  return (
    <AbsoluteFill>
      {/* কাউন্টার */}
      <div style={{ position: "absolute", right: 120, top: 70, opacity: ramp(frame, c[0] + 10, 14) }}>
        <GlassCard
          style={{
            borderRadius: RADIUS.pill,
            padding: "10px 34px",
            display: "flex",
            alignItems: "baseline",
            gap: 14,
          }}
        >
          <span style={{ ...textBase, fontSize: 52, color: COLORS.hero, fontFamily: FONT.latin }}>
            {`0${active + 1}`}
          </span>
          <span style={{ ...textBase, fontSize: 36, color: COLORS.textDim, fontFamily: FONT.latin, fontWeight: FONT.weightBody }}>
            / 03
          </span>
        </GlassCard>
      </div>

      {/* 3D কার্ড */}
      <div style={{ position: "absolute", inset: 0, perspective: 2200 }}>
        {ITEMS.map((it, i) => {
          const d = i - pos;
          const ad = Math.abs(d);
          const x = d * 790;
          const z = -ad * 340;
          const rot = -d * 36;
          const sc = 1 - 0.1 * Math.min(ad, 1.6);
          const op = interpolate(ad, [0, 1, 2], [1, 0.5, 0.2], { extrapolateRight: "clamp" }) * Math.min(1, enter * 1.4);
          return (
            <div
              key={it.file}
              style={{
                position: "absolute",
                left: 960 - CARD_W / 2,
                top: 110,
                width: CARD_W,
                height: CARD_H,
                opacity: op,
                zIndex: 10 - Math.round(ad * 3),
                transform: `translate3d(${x}px, ${(1 - enter) * 140}px, ${z}px) rotateY(${rot}deg) scale(${sc})`,
              }}
            >
              <ImageCard
                file={it.file}
                width={CARD_W}
                height={CARD_H}
                zoom={1.04 + 0.05 * Math.sin((frame + i * 40) * 0.03)}
                objectPosition={it.file === "rizq-lantern" ? "50% 62%" : "50% 50%"}
              />
            </div>
          );
        })}
      </div>

      {/* ক্যাপশন: প্রশ্ন → উত্তর */}
      {ITEMS.map((it, i) => {
        const start = c[i];
        const next = i < 2 ? c[i + 1] : Infinity;
        const vis =
          Math.min(ramp(frame, start, 8), 1 - (next === Infinity ? 0 : ramp(frame, next - 8, 8))) ;
        const ansStart = start + 36;
        return (
          <div
            key={it.cue}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 710,
              height: 300,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-start",
              gap: 4,
              opacity: vis,
            }}
          >
            <Words text={it.question} start={start + 2} fontSize={98} align="center" stagger={5} wordStyles={{}} />
            <Sweep start={ansStart + 8} fontSize={116} dur={16}>
              <Words
                text={ANSWER}
                start={ansStart}
                fontSize={116}
                align="center"
                mode="pop"
                stagger={5}
                wordStyles={{ 0: gradientText(), 1: gradientText() }}
              />
            </Sweep>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
