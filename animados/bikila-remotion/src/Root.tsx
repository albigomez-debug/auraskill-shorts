import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/bikila/Short";
import { TOTAL, FPS } from "./videos/bikila/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Bikila" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
