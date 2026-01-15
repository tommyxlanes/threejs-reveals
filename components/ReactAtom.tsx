// components/ReactAtom.tsx
"use client";

import { useMemo } from "react";
import * as THREE from "three";

function Ellipse({ rotation }: any) {
  const geometry = useMemo(() => {
    const curve = new THREE.EllipseCurve(
      0,
      0, // center x, y
      10,
      3, // xRadius, yRadius
      0,
      2 * Math.PI, // start, end angle
      false, // clockwise
      0 // rotation
    );
    const points = curve.getPoints(50);
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  return (
    <line geometry={geometry} rotation={rotation}>
      <lineBasicMaterial color="#00d9ff" />
    </line>
  );
}

export default function ReactAtom({ position, scale }: any) {
  return (
    <group position={position} scale={scale}>
      <Ellipse rotation={[0, 0, 0]} />
      <Ellipse rotation={[0, 0, Math.PI / 3]} />
      <Ellipse rotation={[0, 0, -Math.PI / 3]} />
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color="#ff3366" />
      </mesh>
    </group>
  );
}
