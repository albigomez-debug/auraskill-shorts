import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/aleja/Short";
import { TOTAL, FPS } from "./videos/aleja/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Aleja" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
