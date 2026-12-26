import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/papas/Short";
import { TOTAL, FPS } from "./videos/papas/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Papas" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
