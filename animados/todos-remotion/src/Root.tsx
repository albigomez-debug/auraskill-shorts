import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/todos/Short";
import { TOTAL, FPS } from "./videos/todos/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Todos" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
