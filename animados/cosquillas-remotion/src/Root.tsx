import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/cosquillas/Short";
import { TOTAL, FPS } from "./videos/cosquillas/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Cosquillas" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
