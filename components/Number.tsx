// components/Number.tsx
"use client";

import { useRef, Suspense } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Text from "./Text";
import ReactAtom from "./ReactAtom";

export default function Number({ mouse, hover }: any) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.x = THREE.MathUtils.lerp(
        ref.current.position.x,
        state.mouse.x * 2,
        0.1
      );
      ref.current.rotation.x = THREE.MathUtils.lerp(
        ref.current.rotation.x,
        state.mouse.y / 2,
        0.1
      );
      ref.current.rotation.y = 0.8;
    }
  });

  return (
    <Suspense fallback={null}>
      <group ref={ref}>
        <Text
          onClick={() =>
            window.open("https://github.com/pmndrs/react-three-fiber", "_blank")
          }
          onPointerOver={() => hover(true)}
          onPointerOut={() => hover(false)}
        >
          4
        </Text>
        <ReactAtom position={[35, -20, 0]} scale={[1, 0.5, 1]} />
      </group>
    </Suspense>
  );
}
