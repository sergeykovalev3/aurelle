"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { useStore } from "@/lib/store";
import { Backdrop } from "../Backdrop";
import { CameraRig } from "../CameraRig";
import { Floor } from "../Floor";
import { Lights } from "../Lights";
import { Lineup } from "../Lineup";
import styles from "./SceneCanvas.module.scss";

function ReadySignal() {
  const frames = useRef(0);
  const revealed = useStore((state) => state.revealed);
  const covered = useStore((state) => state.covered);
  const invalidate = useThree((state) => state.invalidate);

  useFrame(() => {
    frames.current += 1;
    if (frames.current < 4) invalidate();
    if (frames.current === 4) useStore.getState().setReady();
  });

  useEffect(() => {
    if (revealed && !covered) invalidate();
  }, [revealed, covered, invalidate]);

  return null;
}

export function SceneCanvas() {
  const quality = useStore((state) => state.quality);
  const reducedMotion = useStore((state) => state.reducedMotion);
  const setQuality = useStore((state) => state.setQuality);
  const covered = useStore((state) => state.covered);
  const high = quality === "high";
  const idleLoop = reducedMotion ? "demand" : "always";

  return (
    <div className={styles.canvas} aria-hidden="true">
      <Canvas
        dpr={high ? [1, 1.5] : 1}
        frameloop={covered ? "never" : idleLoop}
        onCreated={({ gl }) => {
          gl.transmissionResolutionScale = 0.6;
        }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ fov: 32, near: 0.1, far: 60, position: [0, 0, 6] }}
      >
        <PerformanceMonitor onDecline={() => setQuality("low")} />
        <CameraRig />
        <Lights />
        <Backdrop />
        <Floor />
        <Lineup />
        <ReadySignal />
      </Canvas>
    </div>
  );
}
