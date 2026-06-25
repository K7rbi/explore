import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, staticFile } from "remotion";
import { Video } from "@remotion/media";

interface ClipSceneProps {
  src: string;
  label?: string;
}

export const ClipScene: React.FC<ClipSceneProps> = ({ src, label }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const labelOpacity = interpolate(
    frame,
    [fps * 0.3, fps * 0.8, durationInFrames - fps * 0.5, durationInFrames - fps * 0.1],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div style={{ position: "absolute", inset: 0, background: "#000" }}>
      <Video
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      {label && (
        <div
          style={{
            position: "absolute",
            bottom: 80,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: labelOpacity,
          }}
        >
          <div
            style={{
              background: "rgba(0,0,0,0.55)",
              backdropFilter: "blur(8px)",
              color: "#fff",
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontWeight: 500,
              fontSize: 28,
              letterSpacing: 1,
              padding: "10px 28px",
              borderRadius: 50,
            }}
          >
            {label}
          </div>
        </div>
      )}
    </div>
  );
};
