"use client";

import { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { createLabelTexture } from "./labelTexture";
import { createLabelGeometry } from "./profiles";

export function Label({ name }: { name: string }) {
  const invalidate = useThree((state) => state.invalidate);
  const geometry = useMemo(() => createLabelGeometry(), []);
  const texture = useMemo(() => createLabelTexture(name, invalidate), [name, invalidate]);

  useEffect(
    () => () => {
      geometry.dispose();
      texture.dispose();
    },
    [geometry, texture],
  );

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial map={texture} transparent roughness={0.6} envMapIntensity={1.25} />
    </mesh>
  );
}
