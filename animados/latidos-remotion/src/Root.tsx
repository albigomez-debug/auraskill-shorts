import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/latidos/Short";
import { TOTAL, FPS } from "./videos/latidos/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Latidos" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
