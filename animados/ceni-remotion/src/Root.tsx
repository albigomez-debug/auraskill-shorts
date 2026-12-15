import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/ceni/Short";
import { TOTAL, FPS } from "./videos/ceni/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Ceni" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
