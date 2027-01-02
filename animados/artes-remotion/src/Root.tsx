import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/artes/Short";
import { TOTAL, FPS } from "./videos/artes/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Artes" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
