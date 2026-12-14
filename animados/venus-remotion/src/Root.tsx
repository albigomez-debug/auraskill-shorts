import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/venus/Short";
import { TOTAL, FPS } from "./videos/venus/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Venus" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
