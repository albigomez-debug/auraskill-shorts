import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/conte/Short";
import { TOTAL, FPS } from "./videos/conte/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Conte" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
