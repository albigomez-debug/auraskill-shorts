import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/soga/Short";
import { TOTAL, FPS } from "./videos/soga/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Soga" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
