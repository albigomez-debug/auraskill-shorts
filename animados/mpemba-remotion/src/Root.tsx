import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/mpemba/Short";
import { TOTAL, FPS } from "./videos/mpemba/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Mpemba" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
