import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/muralla/Short";
import { TOTAL, FPS } from "./videos/muralla/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Muralla" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
