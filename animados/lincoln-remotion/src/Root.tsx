import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/lincoln/Short";
import { TOTAL, FPS } from "./videos/lincoln/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Lincoln" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
