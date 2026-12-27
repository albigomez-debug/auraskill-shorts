import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/nube/Short";
import { TOTAL, FPS } from "./videos/nube/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Nube" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
