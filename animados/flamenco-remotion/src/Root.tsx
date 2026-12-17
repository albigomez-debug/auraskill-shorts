import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/flamenco/Short";
import { TOTAL, FPS } from "./videos/flamenco/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Flamenco" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
