import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/uvas/Short";
import { TOTAL, FPS } from "./videos/uvas/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Uvas" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
