import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/tomate/Short";
import { TOTAL, FPS } from "./videos/tomate/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Tomate" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
