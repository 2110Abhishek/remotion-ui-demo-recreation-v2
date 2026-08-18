import React from "react";
import {Composition} from "remotion";
import {UIWebsitePromo} from "./UIWebsitePromo";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="UIWebsitePromo"
    component={UIWebsitePromo}
    durationInFrames={1080}
    fps={30}
    width={1920}
    height={1080}
  />
);
