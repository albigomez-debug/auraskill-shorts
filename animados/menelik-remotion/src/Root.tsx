import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/menelik/Short";
import { TOTAL, FPS } from "./videos/menelik/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Menelik" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
