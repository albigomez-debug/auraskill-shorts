import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/bajito/Short";
import { TOTAL, FPS } from "./videos/bajito/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Bajito" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
