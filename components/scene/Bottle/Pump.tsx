"use client";

import { forwardRef, useEffect, useMemo } from "react";
import { CatmullRomCurve3, TubeGeometry, Vector3, type Group } from "three";

export const Pump = forwardRef<Group, { metal: string }>(function Pump({ metal }, ref) {
  const tube = useMemo(() => {
    const path = new CatmullRomCurve3([
      new Vector3(0, 2.3, 0),
      new Vector3(0, 1.5, 0),
      new Vector3(0.05, 0.9, -0.04),
      new Vector3(0.2, 0.42, -0.1),
    ]);
    return new TubeGeometry(path, 48, 0.012, 10);
  }, []);

  useEffect(() => () => tube.dispose(), [tube]);

  return (
    <group ref={ref}>
      <mesh geometry={tube}>
        <meshStandardMaterial color="#8a7a60" roughness={0.25} metalness={0.4} />
      </mesh>
      <mesh position-y={2.22}>
        <cylinderGeometry args={[0.305, 0.305, 0.16, 64, 1, true]} />
        <meshStandardMaterial color={metal} metalness={1} roughness={0.18} />
      </mesh>
      {[2.15, 2.29].map((y) => (
        <mesh key={y} position-y={y} rotation-x={Math.PI / 2}>
          <torusGeometry args={[0.305, 0.016, 12, 64]} />
          <meshStandardMaterial color={metal} metalness={1} roughness={0.12} />
        </mesh>
      ))}
      <mesh position-y={2.42}>
        <cylinderGeometry args={[0.07, 0.09, 0.18, 32]} />
        <meshStandardMaterial color={metal} metalness={1} roughness={0.3} />
      </mesh>
      <mesh position-y={2.6}>
        <cylinderGeometry args={[0.15, 0.15, 0.2, 48]} />
        <meshStandardMaterial color={metal} metalness={1} roughness={0.22} />
      </mesh>
      <mesh position={[0, 2.62, 0.151]}>
        <circleGeometry args={[0.025, 20]} />
        <meshBasicMaterial color="#0b0a09" />
      </mesh>
    </group>
  );
});
