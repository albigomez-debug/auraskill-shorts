import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/stubbs/Short";
import { TOTAL, FPS } from "./videos/stubbs/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Stubbs" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
