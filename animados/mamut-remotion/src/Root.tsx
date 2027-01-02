import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/mamut/Short";
import { TOTAL, FPS } from "./videos/mamut/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Mamut" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
