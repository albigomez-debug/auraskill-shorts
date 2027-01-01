import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/delfin/Short";
import { TOTAL, FPS } from "./videos/delfin/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Delfin" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
