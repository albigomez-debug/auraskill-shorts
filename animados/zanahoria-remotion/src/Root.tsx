import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/zanahoria/Short";
import { TOTAL, FPS } from "./videos/zanahoria/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Zanahoria" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
