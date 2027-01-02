import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/pisa/Short";
import { TOTAL, FPS } from "./videos/pisa/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Pisa" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
