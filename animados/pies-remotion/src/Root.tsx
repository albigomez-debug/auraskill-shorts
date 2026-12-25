import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/pies/Short";
import { TOTAL, FPS } from "./videos/pies/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Pies" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
