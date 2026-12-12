import React from "react";
import { Img, staticFile } from "remotion";
import { COLORS, GRADIENTS, RADIUS, SHADOW } from "../theme";

export const GlassCard: React.FC<{
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      background: COLORS.glassStrong,
      border: `1.5px solid ${COLORS.stroke}`,
      borderRadius: RADIUS.card,
      boxShadow: SHADOW.card,
      backdropFilter: "blur(22px)",
      ...style,
    }}
  >
    {children}
  </div>
);

/** গোলাকার ছবি-কার্ড; zoom/pan ফ্রেম অনুযায়ী বাইরে থেকে আসে */
export const ImageCard: React.FC<{
  file: string;
  width: number;
  height: number;
  zoom?: number;
  panX?: number;
  scrim?: boolean;
  radius?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  objectPosition?: string;
}> = ({
  file,
  width,
  height,
  zoom = 1,
  panX = 0,
  scrim = false,
  radius = RADIUS.card,
  style,
  children,
  objectPosition = "50% 50%",
}) => (
  <div
    style={{
      width,
      height,
      borderRadius: radius,
      overflow: "hidden",
      position: "relative",
      boxShadow: SHADOW.card,
      background: COLORS.bgDeep,
      ...style,
    }}
  >
    <Img
      src={staticFile(`images/${file}.jpg`)}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition,
        scale: String(zoom),
        translate: `${panX}px 0px`,
      }}
    />
    {scrim ? (
      <div style={{ position: "absolute", inset: 0, background: GRADIENTS.scrim }} />
    ) : null}
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: radius,
        boxShadow: `inset 0 0 0 1.5px ${COLORS.strokeHero}`,
      }}
    />
    {children}
  </div>
);

/** পুরো ফ্রেম জুড়ে ছবি + গাঢ় স্ক্রিম (ব্যাকগ্রাউন্ড হিসেবে) */
export const FullBleed: React.FC<{
  file: string;
  zoom?: number;
  opacity?: number;
  blur?: number;
  panX?: number;
}> = ({ file, zoom = 1, opacity = 0.5, blur = 0, panX = 0 }) => (
  <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
    <Img
      src={staticFile(`images/${file}.jpg`)}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        opacity,
        scale: String(zoom),
        translate: `${panX}px 0px`,
        filter: blur ? `blur(${blur}px)` : undefined,
      }}
    />
    <div style={{ position: "absolute", inset: 0, background: GRADIENTS.scrim }} />
  </div>
);
