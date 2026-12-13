import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/corazones/Short";
import { TOTAL, FPS } from "./videos/corazones/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Corazones" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
