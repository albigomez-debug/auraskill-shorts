import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/balon/Short";
import { TOTAL, FPS } from "./videos/balon/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Balon" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
