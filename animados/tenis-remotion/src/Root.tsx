import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/tenis/Short";
import { TOTAL, FPS } from "./videos/tenis/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Tenis" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
