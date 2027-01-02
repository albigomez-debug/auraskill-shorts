import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/golf/Short";
import { TOTAL, FPS } from "./videos/golf/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Golf" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
