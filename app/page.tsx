// app/page.tsx
"use client";

import { Suspense, useState, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import Scene from "@/components/Scene";
import PackOpeningAnimation from "@/components/Packopenanimation";
import PackOpenTwo from "@/components/PackopenTwo";

export default function Home() {
  const [hovered, setHovered] = useState(false);
  const mouse = useRef([0, 0]);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto";
  }, [hovered]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = [e.clientX, e.clientY];
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const isMobile =
    typeof navigator !== "undefined" &&
    /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  return (
    <main className="relative w-full h-screen overflow-hidden bg-[#020207]">
      {/* <PackOpeningAnimation /> */}
      <PackOpenTwo />
    </main>
  );
}
