import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/torre/Short";
import { TOTAL, FPS } from "./videos/torre/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Torre" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
