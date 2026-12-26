import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/nuggets/Short";
import { TOTAL, FPS } from "./videos/nuggets/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Nuggets" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
