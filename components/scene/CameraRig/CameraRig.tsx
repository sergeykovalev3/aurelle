"use client";

import { useFrame } from "@react-three/fiber";
import { MathUtils, PerspectiveCamera } from "three";
import { rig } from "@/lib/rig";

const MOBILE_LIFT = 0.22;
const MOBILE_FINALE_LIFT = 0.1;
const MOBILE_EXPLODE_DROP = 0.04;
const MOBILE_EXPLODE_PULL = 0.45;
const MOBILE_EXPLODE_RADIUS = 10;
const MOBILE_EXPLODE_TARGET = 1.35;
const MOBILE_CLOSE_RADIUS = 7.8;
const MOBILE_CLOSE_DEPTH = 0.3;

function portraitRadius() {
  const closeness = Math.max(0, MOBILE_CLOSE_RADIUS - rig.radius);
  const base = rig.radius + closeness * (1 - MOBILE_CLOSE_DEPTH);
  return MathUtils.lerp(base, MOBILE_EXPLODE_RADIUS, rig.explode) * (1 + rig.explode * MOBILE_EXPLODE_PULL);
}

function portraitTarget() {
  return MathUtils.lerp(Math.max(rig.targetY, 0), MOBILE_EXPLODE_TARGET, rig.explode);
}

export function CameraRig() {
  useFrame((state) => {
    const camera = state.camera as PerspectiveCamera;
    const aspect = state.size.width / state.size.height;
    const wide = aspect >= 1;
    const framed = wide ? rig.radius : portraitRadius();
    const radius = framed * (1 + rig.dolly) * (1 + Math.max(0, 1.6 - aspect) * 0.55);
    const viewHeight = 2 * radius * Math.tan(MathUtils.degToRad(camera.fov) / 2);
    const horizontal = wide ? rig.shift * viewHeight * aspect : 0;
    const mobileLift =
      MOBILE_LIFT * (1 - rig.lineup) + MOBILE_FINALE_LIFT * rig.focus - MOBILE_EXPLODE_DROP * rig.explode;
    const vertical = (wide ? rig.vShift : rig.vShift + mobileLift) * viewHeight;

    const azimuth = rig.azimuth + rig.swing;
    const rightX = Math.cos(azimuth);
    const rightZ = -Math.sin(azimuth);
    const targetX = -rightX * horizontal;
    const targetY = (wide ? rig.targetY : portraitTarget()) - vertical;
    const targetZ = -rightZ * horizontal;

    const flat = Math.cos(rig.elevation);
    camera.position.set(
      targetX + radius * Math.sin(azimuth) * flat,
      targetY + radius * Math.sin(rig.elevation),
      targetZ + radius * Math.cos(azimuth) * flat,
    );
    camera.lookAt(targetX, targetY, targetZ);
  });

  return null;
}
