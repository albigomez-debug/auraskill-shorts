import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/momias/Short";
import { TOTAL, FPS } from "./videos/momias/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Momias" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
