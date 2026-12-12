import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/joughin/Short";
import { TOTAL, FPS } from "./videos/joughin/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Joughin" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
