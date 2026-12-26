import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/koala/Short";
import { TOTAL, FPS } from "./videos/koala/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Koala" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
