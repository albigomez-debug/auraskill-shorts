import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/pele/Short";
import { TOTAL, FPS } from "./videos/pele/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Pele" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
