import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/marte/Short";
import { TOTAL, FPS } from "./videos/marte/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Marte" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
