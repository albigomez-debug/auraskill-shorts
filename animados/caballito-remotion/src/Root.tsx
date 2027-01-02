import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/caballito/Short";
import { TOTAL, FPS } from "./videos/caballito/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Caballito" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
