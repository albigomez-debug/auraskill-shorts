import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/einstein/Short";
import { TOTAL, FPS } from "./videos/einstein/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Einstein" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
