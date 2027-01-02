import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/fresa/Short";
import { TOTAL, FPS } from "./videos/fresa/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Fresa" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
