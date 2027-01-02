import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/higado/Short";
import { TOTAL, FPS } from "./videos/higado/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Higado" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
