import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/miel/Short";
import { TOTAL, FPS } from "./videos/miel/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Miel" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
