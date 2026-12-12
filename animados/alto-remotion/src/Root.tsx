import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/alto/Short";
import { TOTAL, FPS } from "./videos/alto/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Alto" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
