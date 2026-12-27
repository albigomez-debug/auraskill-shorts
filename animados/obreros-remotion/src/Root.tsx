import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/obreros/Short";
import { TOTAL, FPS } from "./videos/obreros/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Obreros" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
