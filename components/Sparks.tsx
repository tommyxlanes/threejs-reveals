// components/Sparks.tsx
"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function Fatline({ curve, color }: any) {
  const geometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(curve);
  }, [curve]);

  return (
    <primitive
      object={
        new THREE.Line(
          geometry,
          new THREE.LineBasicMaterial({
            color,
            transparent: true,
            opacity: 0.6,
          })
        )
      }
    />
  );
}

export default function Sparks({ count, colors, mouse, radius = 10 }: any) {
  const lines = useMemo(() => {
    const r = () => Math.max(0.2, Math.random());
    return new Array(count).fill(0).map((_, index) => {
      const pos = new THREE.Vector3(
        Math.sin(0) * radius * r(),
        Math.cos(0) * radius * r(),
        0
      );

      const points = new Array(30).fill(0).map((_, i) => {
        const angle = (i / 20) * Math.PI * 2;
        return pos
          .add(
            new THREE.Vector3(
              Math.sin(angle) * radius * r(),
              Math.cos(angle) * radius * r(),
              0
            )
          )
          .clone();
      });

      const curve = new THREE.CatmullRomCurve3(points).getPoints(1000);

      return {
        color: colors[parseInt(String(colors.length * Math.random()))],
        curve,
      };
    });
  }, [count, colors, radius]);

  const ref = useRef<THREE.Group>(null);
  const { size, viewport } = useThree();
  const aspect = size.width / viewport.width;

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.x = THREE.MathUtils.lerp(
        ref.current.rotation.x,
        0 + mouse.current[1] / aspect / 200,
        0.1
      );
      ref.current.rotation.y = THREE.MathUtils.lerp(
        ref.current.rotation.y,
        0 + mouse.current[0] / aspect / 400,
        0.1
      );
    }
  });

  return (
    <group ref={ref}>
      <group position={[-radius * 2, -radius, -10]} scale={[1, 1.3, 1]}>
        {lines.map((props, index) => (
          <Fatline key={index} {...props} />
        ))}
      </group>
    </group>
  );
}
