"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color, Vector3, type ShaderMaterial } from "three";
import { rig } from "@/lib/rig";
import { createBackdropShader } from "./backdropShader";

const BASE_DARK = new Color("#0a0908");
const BASE_WARM = new Color("#241c15");
const origin = new Vector3();

export function Backdrop() {
  const material = useRef<ShaderMaterial>(null);
  const shader = useMemo(() => createBackdropShader(), []);

  useFrame((state) => {
    if (!material.current) return;
    const { uBase, uColor, uCenter, uStrength, uAspect } = material.current.uniforms;
    origin.set(0, 0, 0).project(state.camera);
    uCenter.value.set(origin.x * 0.5 + 0.5, origin.y * 0.5 + 0.5);
    uBase.value.lerpColors(BASE_DARK, BASE_WARM, rig.bgMix);
    uColor.value.setRGB(rig.r, rig.g, rig.b);
    uStrength.value = rig.intro * (1 + rig.flare * 1.1);
    uAspect.value = state.size.width / state.size.height;
  });

  return (
    <mesh renderOrder={-10} frustumCulled={false}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial ref={material} args={[shader]} depthWrite={false} />
    </mesh>
  );
}
