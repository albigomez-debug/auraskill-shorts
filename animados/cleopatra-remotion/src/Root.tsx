import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/cleopatra/Short";
import { TOTAL, FPS } from "./videos/cleopatra/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Cleopatra" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
