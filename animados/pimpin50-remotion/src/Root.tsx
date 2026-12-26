import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/pimpin50/Short";
import { TOTAL, FPS } from "./videos/pimpin50/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Pimpin50" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
