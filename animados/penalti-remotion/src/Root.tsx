import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/penalti/Short";
import { TOTAL, FPS } from "./videos/penalti/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Penalti" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
