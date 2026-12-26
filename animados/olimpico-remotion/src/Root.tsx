import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/olimpico/Short";
import { TOTAL, FPS } from "./videos/olimpico/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Olimpico" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
