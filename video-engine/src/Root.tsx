import React from "react";
import {
  AbsoluteFill,
  Composition,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const DemoVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames - 1], [0, 1]);
  const titleOpacity = interpolate(frame, [0, 18, 150, 179], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [0, 24], [55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const seconds = (frame / fps).toFixed(1);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#101827",
        color: "white",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, #25466b 0%, #101827 62%)",
          opacity: 0.9,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          borderRadius: "50%",
          border: "2px solid rgba(120,190,255,0.22)",
          transform: `scale(${0.65 + progress * 0.45})`,
        }}
      />
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 34,
            letterSpacing: 12,
            color: "#8dc8ff",
            marginBottom: 22,
            fontWeight: 700,
          }}
        >
          SINIXE STUDIO
        </div>
        <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -4 }}>
          MAKE IT MOVE.
        </div>
        <div style={{ fontSize: 27, color: "#c5d5e8", marginTop: 24 }}>
          Your ideas, rendered frame by frame.
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 58,
          fontSize: 18,
          color: "#9bb2cc",
          letterSpacing: 3,
        }}
      >
        REMOTION + FFMPEG · {seconds}s
      </div>
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => (
  <>
    <Composition
      id="Demo"
      component={DemoVideo}
      durationInFrames={180}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);
