import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/rodilla/Short";
import { TOTAL, FPS } from "./videos/rodilla/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Rodilla" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
