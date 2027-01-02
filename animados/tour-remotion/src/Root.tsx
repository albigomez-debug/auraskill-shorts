import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/tour/Short";
import { TOTAL, FPS } from "./videos/tour/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Tour" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
