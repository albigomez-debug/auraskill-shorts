import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/siglo/Short";
import { TOTAL, FPS } from "./videos/siglo/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Siglo" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
