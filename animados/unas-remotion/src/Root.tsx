import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/unas/Short";
import { TOTAL, FPS } from "./videos/unas/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Unas" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
