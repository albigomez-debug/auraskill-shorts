import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/ajolote/Short";
import { TOTAL, FPS } from "./videos/ajolote/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Ajolote" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
