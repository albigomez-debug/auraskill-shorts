import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/chimbo/Short";
import { TOTAL, FPS } from "./videos/chimbo/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Chimbo" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
