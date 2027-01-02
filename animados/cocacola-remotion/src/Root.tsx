import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/cocacola/Short";
import { TOTAL, FPS } from "./videos/cocacola/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Cocacola" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
