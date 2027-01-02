import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/estomago/Short";
import { TOTAL, FPS } from "./videos/estomago/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Estomago" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
