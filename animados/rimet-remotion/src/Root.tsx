import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/rimet/Short";
import { TOTAL, FPS } from "./videos/rimet/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Rimet" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
