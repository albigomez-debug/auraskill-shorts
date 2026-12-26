import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/platano/Short";
import { TOTAL, FPS } from "./videos/platano/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Platano" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
