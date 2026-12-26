import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/arboles/Short";
import { TOTAL, FPS } from "./videos/arboles/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Arboles" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
