"use client";

import dynamic from "next/dynamic";

const SceneCanvas = dynamic(() => import("../SceneCanvas").then((module) => module.SceneCanvas), {
  ssr: false,
});

export function SceneLoader() {
  return <SceneCanvas />;
}
