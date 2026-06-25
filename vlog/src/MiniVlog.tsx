import React from "react";
import { AbsoluteFill } from "remotion";
import {
  TransitionSeries,
  linearTiming,
  springTiming,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { TitleCard } from "./TitleCard";
import { ClipScene } from "./ClipScene";

export type MiniVlogProps = {
  clipDurations: number[];
} & Record<string, unknown>;

const FPS = 30;
const TRANSITION_FRAMES = 18;
const TITLE_DURATION_SEC = 3;

export const MiniVlog: React.FC<MiniVlogProps> = ({ clipDurations }) => {
  const clips = [
    { src: "clips/clip1.mp4", label: "9:39 PM" },
    { src: "clips/clip2.mp4", label: "9:40 PM" },
    { src: "clips/clip3.mp4", label: "9:40 PM" },
    { src: "clips/clip4.mp4", label: "9:40 PM" },
    { src: "clips/clip5.mp4", label: "9:40 PM" },
  ];

  const transitions = [
    fade(),
    slide({ direction: "from-right" }),
    fade(),
    slide({ direction: "from-left" }),
  ];

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <TransitionSeries>
        {/* Title card */}
        <TransitionSeries.Sequence
          durationInFrames={Math.round(TITLE_DURATION_SEC * FPS)}
          premountFor={TRANSITION_FRAMES}
        >
          <TitleCard />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* Video clips */}
        {clips.map((clip, i) => {
          // Each clip must be longer than the adjacent transition
          const durationFrames = Math.max(
            TRANSITION_FRAMES + 1,
            Math.round((clipDurations[i] ?? 5) * FPS),
          );
          const isLast = i === clips.length - 1;

          return (
            <React.Fragment key={clip.src}>
              <TransitionSeries.Sequence
                durationInFrames={durationFrames}
                premountFor={TRANSITION_FRAMES}
              >
                <ClipScene src={clip.src} label={clip.label} />
              </TransitionSeries.Sequence>
              {!isLast && (
                <TransitionSeries.Transition
                  presentation={transitions[i % transitions.length]}
                  timing={springTiming({
                    config: { damping: 200 },
                    durationInFrames: TRANSITION_FRAMES,
                  })}
                />
              )}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
