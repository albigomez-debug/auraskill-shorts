import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/ballena/Short";
import { TOTAL, FPS } from "./videos/ballena/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Ballena" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
