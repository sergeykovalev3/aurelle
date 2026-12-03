"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Color, type DirectionalLight, type SpotLight } from "three";
import { rig } from "@/lib/rig";

const WHITE = new Color("#ffffff");

export function Lights() {
  const key = useRef<SpotLight>(null);
  const rim = useRef<DirectionalLight>(null);

  useFrame((state) => {
    state.scene.environmentIntensity = rig.intro * 0.9;
    state.scene.environmentRotation.y = rig.glint + rig.flare * 0.7;
    if (key.current) key.current.intensity = 90 * rig.intro;
    if (rim.current) {
      rim.current.intensity = 2.4 * rig.intro;
      rim.current.color.setRGB(rig.r, rig.g, rig.b).lerp(WHITE, 0.35);
    }
  });

  return (
    <>
      <spotLight ref={key} position={[4, 7, 6]} angle={0.5} penumbra={1} color="#fff1dc" />
      <directionalLight ref={rim} position={[-5, 3, -6]} />
      <Environment resolution={512} frames={1}>
        <Lightformer form="rect" intensity={5} position={[-4, 1.5, 3]} scale={[0.6, 7, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.4} position={[-5, 1, 1]} scale={[3, 7, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={3} position={[5, 1, 1.5]} scale={[0.9, 7, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={3.5} position={[0, 6, 1]} scale={[7, 3, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2.5} color="#ffd9a0" position={[3, 2, -5]} scale={[1, 6, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={0.6} color="#8a6a48" position={[0, -4, 2]} scale={[8, 3, 1]} target={[0, 0, 0]} />
      </Environment>
    </>
  );
}
