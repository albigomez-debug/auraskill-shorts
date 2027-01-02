import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/voley/Short";
import { TOTAL, FPS } from "./videos/voley/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Voley" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
