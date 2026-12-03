"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils, type Group, type Mesh } from "three";
import type { Variant } from "@/lib/content";
import { rig } from "@/lib/rig";
import { useStore } from "@/lib/store";
import { Glass } from "./Glass";
import { Label } from "./Label";
import { Liquid } from "./Liquid";
import { Pump } from "./Pump";
import { BOTTLE_CENTER_Y, CAP_BASE_Y, createCapGeometry } from "./profiles";

type Props = { variant: Variant; driven: boolean; phase: number };

export function Bottle({ variant, driven, phase }: Props) {
  const root = useRef<Group>(null);
  const cap = useRef<Mesh>(null);
  const pump = useRef<Group>(null);
  const capGeometry = useMemo(() => createCapGeometry(), []);

  useEffect(() => () => capGeometry.dispose(), [capGeometry]);

  useFrame((state, delta) => {
    if (!root.current || !cap.current || !pump.current) return;
    const reduced = useStore.getState().reducedMotion;
    const time = state.clock.elapsedTime;
    const explode = driven ? rig.explode : 0;
    const tilt = driven ? rig.tilt : 0.25;
    const sway = reduced ? 0 : Math.sin(time * 0.25 + phase) * 0.1;
    const pose = -0.34 * tilt;

    const assembly = driven ? rig.assembly : 0;
    cap.current.position.y = CAP_BASE_Y + explode * 2.6 + assembly * 1.5;
    cap.current.rotation.y = assembly * Math.PI * 1.5;
    pump.current.position.y = explode * 1.9 + assembly * 0.7;

    root.current.rotation.y = MathUtils.damp(root.current.rotation.y, pose + sway + state.pointer.x * 0.25 * tilt, 4, delta);
    root.current.rotation.x = MathUtils.damp(root.current.rotation.x, -state.pointer.y * 0.02 * tilt, 4, delta);
      });

  return (
    <group ref={root}>
      <group position-y={-BOTTLE_CENTER_Y}>
        <group>
          <Glass />
          <Label name={variant.name} />
        </group>
        <Liquid color={variant.liquid} driven={driven} />
        <Pump ref={pump} metal={variant.cap} />
        <mesh ref={cap} geometry={capGeometry} position-y={CAP_BASE_Y}>
          <meshStandardMaterial color={variant.cap} metalness={1} roughness={0.28} envMapIntensity={1.25} />
        </mesh>
      </group>
    </group>
  );
}
