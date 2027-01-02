import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/retina/Short";
import { TOTAL, FPS } from "./videos/retina/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Retina" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
