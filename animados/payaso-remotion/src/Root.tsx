import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/payaso/Short";
import { TOTAL, FPS } from "./videos/payaso/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Payaso" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
