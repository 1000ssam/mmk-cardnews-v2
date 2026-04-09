import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BRUTUS } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card01: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const LABEL_IN = 12;
  const TITLE_IN = 18;
  const SUB_IN = 28;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const labelOpacity = interpolate(frame, [LABEL_IN, LABEL_IN + 10], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [24, 0], { extrapolateRight: "clamp" });
  const subOpacity = interpolate(frame, [SUB_IN, SUB_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image */}
      <Img
        src={staticFile("card-01.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />

      {/* BRUTUS cover overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: BRUTUS.overlay.cover,
        }}
      />

      {/* Top label */}
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 72,
          opacity: labelOpacity,
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            width: 6,
            height: 36,
            background: BRUTUS.colors.accent,
          }}
        />
        <span
          style={{
            ...BRUTUS.typography.headline,
            fontSize: 28,
            color: "#FAFAFA",
            letterSpacing: "0.12em",
          }}
        >
          NOTION UPDATE
        </span>
      </div>

      {/* Main text block */}
      <div
        style={{
          position: "absolute",
          bottom: 110,
          left: 72,
          right: 72,
        }}
      >
        {/* Issue label */}
        <div
          style={{
            fontSize: 30,
            fontWeight: 400,
            letterSpacing: "0.08em",
            color: BRUTUS.colors.accent,
            marginBottom: 20,
            opacity: labelOpacity,
            fontFamily: "'Barlow Condensed', sans-serif",
            textTransform: "uppercase",
          }}
        >
          2025–2026
        </div>

        {/* Headline */}
        <h2
          style={{
            ...BRUTUS.typography.headline,
            fontSize: 88,
            lineHeight: 0.95,
            color: "#FAFAFA",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 28,
          }}
        >
          NOTION이
          <br />
          달라졌다
        </h2>

        {/* Subheadline */}
        <p
          style={{
            ...BRUTUS.typography.body,
            fontSize: 38,
            fontWeight: 300,
            color: "rgba(250,250,250,0.82)",
            lineHeight: 1.5,
            opacity: subOpacity,
          }}
        >
          AI 동료의 시대가 열렸다
        </p>
      </div>

      {/* Page number */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          fontWeight: 300,
          letterSpacing: 4,
          color: "rgba(255,255,255,0.35)",
        }}
      >
        1 / 3
      </div>
    </AbsoluteFill>
  );
};
