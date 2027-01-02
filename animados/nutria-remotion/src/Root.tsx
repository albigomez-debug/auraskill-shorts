import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/nutria/Short";
import { TOTAL, FPS } from "./videos/nutria/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Nutria" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
