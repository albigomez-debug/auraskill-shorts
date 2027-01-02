import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/quipu/Short";
import { TOTAL, FPS } from "./videos/quipu/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Quipu" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
