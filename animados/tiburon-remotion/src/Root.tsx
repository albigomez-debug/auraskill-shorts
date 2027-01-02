import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/tiburon/Short";
import { TOTAL, FPS } from "./videos/tiburon/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Tiburon" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
