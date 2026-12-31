import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/ornito/Short";
import { TOTAL, FPS } from "./videos/ornito/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Ornito" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
