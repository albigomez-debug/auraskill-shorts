import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/huesos/Short";
import { TOTAL, FPS } from "./videos/huesos/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Huesos" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
