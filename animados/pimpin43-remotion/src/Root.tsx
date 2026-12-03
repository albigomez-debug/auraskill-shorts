import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/pimpin43/Short";
import { TOTAL, FPS } from "./videos/pimpin43/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Pimpin43" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
