import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/gustavo/Short";
import { TOTAL, FPS } from "./videos/gustavo/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Gustavo" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
