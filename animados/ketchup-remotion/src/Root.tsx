import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/ketchup/Short";
import { TOTAL, FPS } from "./videos/ketchup/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Ketchup" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
