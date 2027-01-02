import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/estribo/Short";
import { TOTAL, FPS } from "./videos/estribo/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Estribo" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
