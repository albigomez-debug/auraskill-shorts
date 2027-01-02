import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/pickles/Short";
import { TOTAL, FPS } from "./videos/pickles/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Pickles" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
