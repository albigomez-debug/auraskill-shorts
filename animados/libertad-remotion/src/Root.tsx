import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/libertad/Short";
import { TOTAL, FPS } from "./videos/libertad/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Libertad" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
