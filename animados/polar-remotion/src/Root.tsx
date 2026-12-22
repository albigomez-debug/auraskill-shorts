import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/polar/Short";
import { TOTAL, FPS } from "./videos/polar/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Polar" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
