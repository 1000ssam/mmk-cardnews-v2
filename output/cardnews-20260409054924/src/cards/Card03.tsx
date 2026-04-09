import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BRUTUS } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card03: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const LABEL_IN = 12;
  const TITLE_IN = 18;
  const SUB_IN = 28;
  const CTA_IN = 38;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const labelOpacity = interpolate(frame, [LABEL_IN, LABEL_IN + 10], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [24, 0], { extrapolateRight: "clamp" });
  const subOpacity = interpolate(frame, [SUB_IN, SUB_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const ctaOpacity = interpolate(frame, [CTA_IN, CTA_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image */}
      <Img
        src={staticFile("card-03.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />

      {/* BRUTUS closing overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: BRUTUS.overlay.closing,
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
          bottom: 120,
          left: 72,
          right: 72,
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            fontSize: 30,
            fontWeight: 400,
            letterSpacing: "0.1em",
            color: "rgba(250,250,250,0.65)",
            marginBottom: 16,
            fontFamily: "'Barlow Condensed', sans-serif",
            textTransform: "uppercase" as const,
            opacity: labelOpacity,
          }}
        >
          PRODUCTIVITY REIMAGINED
        </div>

        {/* Headline */}
        <h2
          style={{
            ...BRUTUS.typography.headline,
            fontSize: 80,
            lineHeight: 0.98,
            color: "#FAFAFA",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 28,
          }}
        >
          생산성의
          <br />
          새 기준
        </h2>

        {/* Subheadline */}
        <p
          style={{
            ...BRUTUS.typography.body,
            fontSize: 36,
            fontWeight: 300,
            color: "rgba(250,250,250,0.82)",
            lineHeight: 1.5,
            opacity: subOpacity,
            marginBottom: 36,
          }}
        >
          지금 Notion을 업그레이드하세요
        </p>

        {/* CTA pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            opacity: ctaOpacity,
          }}
        >
          <div
            style={{
              width: 48,
              height: 3,
              background: BRUTUS.colors.accent,
            }}
          />
          <span
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700,
              fontSize: 32,
              letterSpacing: "0.08em",
              textTransform: "uppercase" as const,
              color: BRUTUS.colors.accent,
            }}
          >
            notion.com
          </span>
        </div>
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
        3 / 3
      </div>
    </AbsoluteFill>
  );
};
