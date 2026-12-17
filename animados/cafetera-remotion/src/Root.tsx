import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/cafetera/Short";
import { TOTAL, FPS } from "./videos/cafetera/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Cafetera" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
