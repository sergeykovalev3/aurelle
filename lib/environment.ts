import type { Quality } from "./store";

type NavigatorWithMemory = Navigator & { deviceMemory?: number };

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(context);
  } catch {
    return false;
  }
}

function detectQuality(): Quality {
  const nav = navigator as NavigatorWithMemory;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const small = window.innerWidth < 768;
  const fewCores = (nav.hardwareConcurrency ?? 8) <= 2;
  const lowMemory = (nav.deviceMemory ?? 8) <= 2;
  return coarse || small || fewCores || lowMemory ? "low" : "high";
}

export function detectEnvironment() {
  return {
    webgl: hasWebGL(),
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    quality: detectQuality(),
  };
}
