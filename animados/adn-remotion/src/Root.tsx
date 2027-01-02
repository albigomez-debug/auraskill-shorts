import React from "react";
import { Composition } from "remotion";
import { Short } from "./videos/adn/Short";
import { TOTAL, FPS } from "./videos/adn/story";
export const Root: React.FC = () => (
  <>
    <Composition id="Adn" component={Short} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </>
);
