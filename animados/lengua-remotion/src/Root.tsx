import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/lengua/Short";
import { TOTAL, FPS } from "./videos/lengua/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Lengua" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
