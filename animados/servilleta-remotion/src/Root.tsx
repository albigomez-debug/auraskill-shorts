import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/servilleta/Short";
import { TOTAL, FPS } from "./videos/servilleta/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Servilleta" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
