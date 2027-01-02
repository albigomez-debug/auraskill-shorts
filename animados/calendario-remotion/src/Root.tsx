import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/calendario/Short";
import { TOTAL, FPS } from "./videos/calendario/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Calendario" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
