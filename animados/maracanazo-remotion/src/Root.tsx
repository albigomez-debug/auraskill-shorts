import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/maracanazo/Short";
import { TOTAL, FPS } from "./videos/maracanazo/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Maracanazo" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
