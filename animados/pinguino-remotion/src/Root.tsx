import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/pinguino/Short";
import { TOTAL, FPS } from "./videos/pinguino/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Pinguino" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
