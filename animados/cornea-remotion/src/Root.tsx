import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/cornea/Short";
import { TOTAL, FPS } from "./videos/cornea/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Cornea" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
