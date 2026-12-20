import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/huellas/Short";
import { TOTAL, FPS } from "./videos/huellas/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Huellas" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
