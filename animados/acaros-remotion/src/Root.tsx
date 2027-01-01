import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/acaros/Short";
import { TOTAL, FPS } from "./videos/acaros/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Acaros" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
