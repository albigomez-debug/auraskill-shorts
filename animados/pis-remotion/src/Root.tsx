import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/pis/Short";
import { TOTAL, FPS } from "./videos/pis/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Pis" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
