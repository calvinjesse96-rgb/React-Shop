"use client";

import { Canvas } from "@react-three/fiber";
import { Model } from "./Laptop";

export default function Scene() {
  return (
    <Canvas>
      <Model />
    </Canvas>
  );
}