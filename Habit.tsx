import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { lerp, pop, ramp } from "../anim";
import { GlassCard } from "../components/Cards";
import { useCueFrame } from "../components/SceneContext";
import { gradientText, MaskLine, Sweep, textBase, Words } from "../components/Words";
import { COLORS, EASE, FONT, RADIUS, SPRING } from "../theme";

const R = 330;
const CIRC = 2 * Math.PI * R;

/** সিন ৬ — প্রতিদিনের অভ্যাস (ফিরে আসা রিং + চেকমার্ক পিল) */
export const Habit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = useCueFrame(10);

  const ringP = ramp(frame, c + 4, 110, EASE.inOut);
  const imgP = pop(frame, fps, c, SPRING.soft);
  const pillP = pop(frame, fps, c + 30, SPRING.pop);
  const check = ramp(frame, c + 108, 14);
  const rot = frame * 0.35;

  return (
    <AbsoluteFill>
      {/* বাঁ: তাসবিহ রিং */}
      <div style={{ position: "absolute", left: 140, top: 150, width: 780, height: 780 }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 999,
            background: `radial-gradient(circle, ${COLORS.heroSoft} 0%, transparent 68%)`,
            opacity: imgP,
          }}
        />
        <svg width={780} height={780} style={{ position: "absolute", inset: 0 }}>
          <circle cx={390} cy={390} r={R} fill="none" stroke={COLORS.stroke} strokeWidth={6} />
          <circle
            cx={390}
            cy={390}
            r={R}
            fill="none"
            stroke={COLORS.hero}
            strokeWidth={10}
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC * (1 - ringP)}
            transform="rotate(-90 390 390)"
          />
        </svg>
        <div
          style={{
            position: "absolute",
            left: 90,
            top: 90,
            width: 600,
            height: 600,
            borderRadius: 999,
            overflow: "hidden",
            opacity: imgP,
            scale: String(0.82 + 0.18 * imgP),
            rotate: `${Math.sin(rot * 0.05) * 3}deg`,
            boxShadow: `0 40px 90px ${COLORS.shadow}`,
          }}
        >
          <Img
            src={staticFile("images/tasbih.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", scale: "1.08" }}
          />
        </div>
      </div>

      {/* ডান: টেক্সট */}
      <div
        style={{
          position: "absolute",
          left: 1010,
          right: 100,
          top: 0,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 22,
        }}
      >
        <MaskLine text="আজ থেকেই" start={c} fontSize={80} style={{ color: COLORS.accent, fontWeight: FONT.weightMid }} />

        <div style={{ opacity: pillP, scale: String(0.8 + 0.2 * pillP), alignSelf: "flex-start" }}>
          <GlassCard
            style={{
              borderRadius: RADIUS.pill,
              padding: "12px 38px 12px 22px",
              display: "flex",
              alignItems: "center",
              gap: 20,
              boxShadow: `0 0 0 1.5px ${COLORS.strokeHero}`,
            }}
          >
            <svg width={64} height={64} viewBox="0 0 64 64">
              <circle cx={32} cy={32} r={28} fill={COLORS.heroSoft} stroke={COLORS.hero} strokeWidth={3} />
              <path
                d="M19 33 L28 42 L46 23"
                fill="none"
                stroke={COLORS.hero}
                strokeWidth={6}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={50}
                strokeDashoffset={50 * (1 - check)}
              />
            </svg>
            <span style={{ ...textBase, fontSize: 74 }}>ইস্তেগফার</span>
          </GlassCard>
        </div>

        <Sweep start={c + 90} fontSize={128} dur={18}>
          <Words
            text="প্রতিদিনের অভ্যাস"
            start={c + 62}
            fontSize={128}
            mode="pop"
            stagger={7}
            wordStyles={{ 0: gradientText(), 1: gradientText() }}
          />
        </Sweep>
      </div>
    </AbsoluteFill>
  );
};
