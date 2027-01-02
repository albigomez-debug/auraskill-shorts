import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/elefante/Short";
import { TOTAL, FPS } from "./videos/elefante/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Elefante" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
