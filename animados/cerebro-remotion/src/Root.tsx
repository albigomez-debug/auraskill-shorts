import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/cerebro/Short";
import { TOTAL, FPS } from "./videos/cerebro/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Cerebro" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
