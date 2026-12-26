import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/aguacate/Short";
import { TOTAL, FPS } from "./videos/aguacate/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Aguacate" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
