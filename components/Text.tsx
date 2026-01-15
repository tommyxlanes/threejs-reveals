// components/Text.tsx
"use client";

import { useMemo } from "react";
import * as THREE from "three";

export default function Text({
  children,
  onClick,
  onPointerOver,
  onPointerOut,
}: any) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();

    // Draw a bold "4" character
    const width = 8;
    const height = 10;
    const thickness = 1.5;

    // Vertical part
    shape.moveTo(0, -height / 2);
    shape.lineTo(0, height / 2);
    shape.lineTo(thickness, height / 2);
    shape.lineTo(thickness, thickness / 2);

    // Horizontal part
    shape.lineTo(width, thickness / 2);
    shape.lineTo(width, -thickness / 2);
    shape.lineTo(thickness, -thickness / 2);
    shape.lineTo(thickness, -height / 2);
    shape.lineTo(0, -height / 2);

    const extrudeSettings = {
      depth: 2,
      bevelEnabled: true,
      bevelThickness: 0.3,
      bevelSize: 0.2,
      bevelSegments: 3,
    };

    const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geo.center();
    return geo;
  }, []);

  return (
    <mesh
      geometry={geometry}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
    >
      <meshBasicMaterial color="#ffffff" />
    </mesh>
  );
}
