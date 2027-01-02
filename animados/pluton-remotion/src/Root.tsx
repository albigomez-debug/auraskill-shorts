import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/pluton/Short";
import { TOTAL, FPS } from "./videos/pluton/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Pluton" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
