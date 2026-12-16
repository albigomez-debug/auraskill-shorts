import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/plata/Short";
import { TOTAL, FPS } from "./videos/plata/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Plata" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
