import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/vikingos/Short";
import { TOTAL, FPS } from "./videos/vikingos/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Vikingos" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
