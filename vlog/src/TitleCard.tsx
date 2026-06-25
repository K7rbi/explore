import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";

export const TitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, fps * 0.5], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const fadeOut = interpolate(
    frame,
    [durationInFrames - fps * 0.5, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", easing: Easing.in(Easing.quad) },
  );

  const opacity = Math.min(fadeIn, fadeOut);

  const slideY = interpolate(frame, [0, fps * 0.5], [40, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity,
      }}
    >
      <div
        style={{
          transform: `translateY(${slideY}px)`,
          textAlign: "center",
          padding: "0 60px",
        }}
      >
        <div
          style={{
            fontSize: 36,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            fontWeight: 300,
            color: "rgba(255,255,255,0.6)",
            letterSpacing: 8,
            textTransform: "uppercase",
            marginBottom: 24,
          }}
        >
          Mini Vlog
        </div>
        <div
          style={{
            fontSize: 100,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1,
            marginBottom: 20,
          }}
        >
          June 25
        </div>
        <div
          style={{
            fontSize: 40,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            fontWeight: 300,
            color: "rgba(255,255,255,0.75)",
            letterSpacing: 2,
          }}
        >
          2026
        </div>
      </div>
    </div>
  );
};
