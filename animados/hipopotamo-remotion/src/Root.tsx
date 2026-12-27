import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/hipopotamo/Short";
import { TOTAL, FPS } from "./videos/hipopotamo/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Hipopotamo" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
