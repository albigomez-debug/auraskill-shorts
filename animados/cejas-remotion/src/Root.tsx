import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/cejas/Short";
import { TOTAL, FPS } from "./videos/cejas/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Cejas" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
