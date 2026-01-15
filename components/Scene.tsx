// components/Scene.tsx
"use client";

import Number from "./Number";
import Particles from "./Particles";
import Sparks from "./Sparks";
import Effects from "./Effects";

export default function Scene({ mouse, hover, isMobile }: any) {
  return (
    <>
      <pointLight distance={100} intensity={4} color="white" />
      <Number mouse={mouse} hover={hover} />
      <Particles count={isMobile ? 5000 : 10000} mouse={mouse} />
      <Sparks
        count={20}
        mouse={mouse}
        colors={[
          "#A2CCB6",
          "#FCEEB5",
          "#EE786E",
          "#e0feff",
          "lightpink",
          "lightblue",
        ]}
      />
      <Effects />
    </>
  );
}
