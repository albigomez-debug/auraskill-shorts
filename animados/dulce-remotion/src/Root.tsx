import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/dulce/Short";
import { TOTAL, FPS } from "./videos/dulce/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Dulce" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
