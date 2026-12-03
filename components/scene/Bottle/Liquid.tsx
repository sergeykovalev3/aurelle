"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, type MeshPhysicalMaterial } from "three";
import { rig } from "@/lib/rig";
import { animateLiquid, captureRest } from "./animateLiquid";
import { createLiquidGeometry } from "./profiles";

type Props = { color: string; driven: boolean };

export function Liquid({ color, driven }: Props) {
  const geometry = useMemo(() => createLiquidGeometry(), []);
  const rest = useMemo(() => captureRest(geometry), [geometry]);
  const tint = useMemo(() => new Color(color), [color]);
  const material = useRef<MeshPhysicalMaterial>(null);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    if (!material.current) return;
    if (driven) {
      tint.setRGB(rig.r, rig.g, rig.b);
      animateLiquid(geometry, rest, rig.note, rig.waves, state.clock.elapsedTime);
    } else {
      material.current.attenuationColor.copy(tint);
    }
    material.current.emissive.copy(tint);
    material.current.emissiveIntensity = 0.2 * rig.intro;
  });

  return (
    <mesh geometry={geometry}>
      <meshPhysicalMaterial
        ref={material}
        vertexColors
        transmission={0.96}
        thickness={0.35}
        ior={1.36}
        roughness={0.015}
        attenuationDistance={0.7}
        envMapIntensity={0.8}
      />
    </mesh>
  );
}
