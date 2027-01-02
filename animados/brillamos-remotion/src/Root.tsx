import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/brillamos/Short";
import { TOTAL, FPS } from "./videos/brillamos/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Brillamos" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
