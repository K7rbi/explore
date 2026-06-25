import React from "react";
import { Composition, CalculateMetadataFunction, staticFile } from "remotion";
import { MiniVlog, MiniVlogProps } from "./MiniVlog";
import { getVideoDuration } from "./getVideoDuration";

const FPS = 30;
const TRANSITION_FRAMES = 18;
const TITLE_DURATION_SEC = 3;
const NUM_TRANSITIONS = 5; // title→clip1, then 4 between clips

const CLIPS = [
  "clips/clip1.mp4",
  "clips/clip2.mp4",
  "clips/clip3.mp4",
  "clips/clip4.mp4",
  "clips/clip5.mp4",
];

const calculateMetadata: CalculateMetadataFunction<MiniVlogProps> = async () => {
  const raw = await Promise.all(
    CLIPS.map((c) => getVideoDuration(staticFile(c)).catch(() => 0)),
  );
  const durations = raw.map((d) => (d && d > 0 ? d : 1));

  const clipFrames = durations.map((d) => Math.max(1, Math.round(d * FPS)));
  const titleFrames = Math.round(TITLE_DURATION_SEC * FPS);
  const totalFrames =
    titleFrames +
    clipFrames.reduce((sum, f) => sum + f, 0) -
    NUM_TRANSITIONS * TRANSITION_FRAMES;

  return {
    durationInFrames: Math.max(totalFrames, 1),
    props: { clipDurations: durations },
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MiniVlog"
      component={MiniVlog}
      durationInFrames={300}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={{ clipDurations: [5, 10, 10, 10, 10] }}
      calculateMetadata={calculateMetadata}
    />
  );
};
