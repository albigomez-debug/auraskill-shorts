import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/bostezo/Short";
import { TOTAL, FPS } from "./videos/bostezo/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Bostezo" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
