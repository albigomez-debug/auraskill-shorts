import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/chocolate/Short";
import { TOTAL, FPS } from "./videos/chocolate/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Chocolate" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
