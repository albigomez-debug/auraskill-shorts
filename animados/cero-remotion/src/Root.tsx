import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/cero/Short";
import { TOTAL, FPS } from "./videos/cero/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Cero" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
