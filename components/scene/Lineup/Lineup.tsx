"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { variants } from "@/lib/content";
import { rig } from "@/lib/rig";
import { Bottle } from "../Bottle";

const SPACING = 3.1;
const OFFSCREEN = 14;

export function Lineup() {
  const slots = useRef<(Group | null)[]>([]);

  useFrame(() => {
    slots.current.forEach((slot, index) => {
      if (!slot) return;
      const relative = index - rig.carousel;
      const entering = index === 0 ? 0 : (1 - rig.lineup) * OFFSCREEN;
      const leaving = Math.sign(relative) * rig.focus * OFFSCREEN;
      const scale = 1 - 0.18 * Math.min(Math.abs(relative), 1);
      slot.position.set(relative * SPACING + entering + leaving, -(1 - rig.intro) * 0.8, 0);
      slot.scale.setScalar(scale);
      slot.visible = index === 0 || rig.lineup > 0.001;
    });
  });

  return (
    <>
      {variants.map((variant, index) => (
        <group
          key={variant.id}
          ref={(node) => {
            slots.current[index] = node;
          }}
        >
          <Bottle variant={variant} driven={index === 0} phase={index * 1.7} />
        </group>
      ))}
    </>
  );
}
