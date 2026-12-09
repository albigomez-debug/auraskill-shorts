import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/pulpo/Short";
import { TOTAL, FPS } from "./videos/pulpo/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Pulpo" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
