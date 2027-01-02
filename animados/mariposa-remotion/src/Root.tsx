import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/mariposa/Short";
import { TOTAL, FPS } from "./videos/mariposa/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Mariposa" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
