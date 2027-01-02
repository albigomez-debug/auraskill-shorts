import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/camaron/Short";
import { TOTAL, FPS } from "./videos/camaron/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Camaron" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
