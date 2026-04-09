import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BRUTUS } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card02: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const ITEM1_IN = 24;
  const ITEM2_IN = 32;
  const ITEM3_IN = 40;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [20, 0], { extrapolateRight: "clamp" });
  const item1Opacity = interpolate(frame, [ITEM1_IN, ITEM1_IN + 10], [0, 1], { extrapolateRight: "clamp" });
  const item1Y = interpolate(frame, [ITEM1_IN, ITEM1_IN + 10], [16, 0], { extrapolateRight: "clamp" });
  const item2Opacity = interpolate(frame, [ITEM2_IN, ITEM2_IN + 10], [0, 1], { extrapolateRight: "clamp" });
  const item2Y = interpolate(frame, [ITEM2_IN, ITEM2_IN + 10], [16, 0], { extrapolateRight: "clamp" });
  const item3Opacity = interpolate(frame, [ITEM3_IN, ITEM3_IN + 10], [0, 1], { extrapolateRight: "clamp" });
  const item3Y = interpolate(frame, [ITEM3_IN, ITEM3_IN + 10], [16, 0], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  const features = [
    {
      label: "AI 에이전트",
      desc: "자율 실행 — 최대 20분간 혼자 일한다",
      opac: item1Opacity,
      y: item1Y,
    },
    {
      label: "대시보드 뷰",
      desc: "모든 데이터를 한 화면에서 한눈에",
      opac: item2Opacity,
      y: item2Y,
    },
    {
      label: "프레젠테이션 모드",
      desc: "Notion 페이지를 바로 발표 슬라이드로",
      opac: item3Opacity,
      y: item3Y,
    },
  ];

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image */}
      <Img
        src={staticFile("card-02.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />

      {/* BRUTUS content overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: BRUTUS.overlay.content,
        }}
      />

      {/* Content block */}
      <div
        style={{
          position: "absolute",
          bottom: 110,
          left: 72,
          right: 72,
        }}
      >
        {/* Section label */}
        <div
          style={{
            fontSize: 28,
            fontWeight: 400,
            letterSpacing: "0.12em",
            color: BRUTUS.colors.accent,
            marginBottom: 18,
            fontFamily: "'Barlow Condensed', sans-serif",
            textTransform: "uppercase" as const,
            opacity: titleOpacity,
          }}
        >
          3 BIG FEATURES
        </div>

        {/* Title */}
        <h2
          style={{
            ...BRUTUS.typography.headline,
            fontSize: 60,
            lineHeight: 1.05,
            color: "#FAFAFA",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 40,
          }}
        >
          주목할
          <br />
          신기능 3가지
        </h2>

        {/* Feature list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {features.map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 20,
                opacity: item.opac,
                transform: `translateY(${item.y}px)`,
              }}
            >
              <div
                style={{
                  width: 4,
                  height: 56,
                  background: BRUTUS.colors.accent,
                  flexShrink: 0,
                  marginTop: 4,
                }}
              />
              <div>
                <div
                  style={{
                    ...BRUTUS.typography.headline,
                    fontSize: 36,
                    color: "#FAFAFA",
                    marginBottom: 4,
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    ...BRUTUS.typography.body,
                    fontSize: 30,
                    color: "rgba(250,250,250,0.72)",
                    lineHeight: 1.45,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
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
        2 / 3
      </div>
    </AbsoluteFill>
  );
};
