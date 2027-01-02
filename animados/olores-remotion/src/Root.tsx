import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/olores/Short";
import { TOTAL, FPS } from "./videos/olores/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Olores" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
