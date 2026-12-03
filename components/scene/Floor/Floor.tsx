"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { MeshBasicMaterial } from "three";
import { rig } from "@/lib/rig";
import { createFloorTexture } from "./floorTexture";

const FLOOR_Y = -1.56;

export function Floor() {
  const texture = useMemo(() => createFloorTexture(), []);
  const material = useRef<MeshBasicMaterial>(null);

  useEffect(() => () => texture.dispose(), [texture]);

  useFrame(() => {
    if (material.current) material.current.opacity = rig.intro;
  });

  return (
    <mesh position-y={FLOOR_Y} rotation-x={-Math.PI / 2} renderOrder={-5}>
      <planeGeometry args={[9, 9]} />
      <meshBasicMaterial ref={material} map={texture} transparent depthWrite={false} />
    </mesh>
  );
}
