import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/tenedor/Short";
import { TOTAL, FPS } from "./videos/tenedor/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Tenedor" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
