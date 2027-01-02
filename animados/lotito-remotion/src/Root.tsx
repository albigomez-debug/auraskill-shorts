import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/lotito/Short";
import { TOTAL, FPS } from "./videos/lotito/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Lotito" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
