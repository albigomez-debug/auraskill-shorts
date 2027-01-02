import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/pepsi/Short";
import { TOTAL, FPS } from "./videos/pepsi/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Pepsi" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
