"use client";

import { useEffect, useMemo } from "react";
import { AdditiveBlending } from "three";
import { createBaseGeometry, createGlassGeometry } from "./profiles";

export function Glass() {
  const geometry = useMemo(() => createGlassGeometry(), []);

  const base = useMemo(() => createBaseGeometry(), []);

  useEffect(
    () => () => {
      geometry.dispose();
      base.dispose();
    },
    [geometry, base],
  );

  return (
    <>
      <mesh geometry={base}>
        <meshPhysicalMaterial
          transmission={1}
          thickness={0.5}
          ior={1.52}
          roughness={0.02}
          attenuationColor="#f3ddba"
          attenuationDistance={3}
          emissive="#4a2f16"
          envMapIntensity={2.2}
        />
      </mesh>
      <mesh geometry={geometry} renderOrder={2}>
      <meshPhysicalMaterial
        color="#0d0b09"
        roughness={0.025}
        ior={1.55}
        specularIntensity={1}
        envMapIntensity={1.7}
        transparent
        blending={AdditiveBlending}
        depthWrite={false}
      />
      </mesh>
    </>
  );
}
