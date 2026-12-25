import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/luzsol/Short";
import { TOTAL, FPS } from "./videos/luzsol/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Luzsol" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
