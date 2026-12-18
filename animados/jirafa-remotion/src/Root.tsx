import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/jirafa/Short";
import { TOTAL, FPS } from "./videos/jirafa/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Jirafa" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
