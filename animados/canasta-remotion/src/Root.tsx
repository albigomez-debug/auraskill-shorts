import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/canasta/Short";
import { TOTAL, FPS } from "./videos/canasta/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Canasta" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
