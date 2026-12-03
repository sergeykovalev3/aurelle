import gsap from "gsap";
import { rig } from "./rig";

export function playStepBurst(duration: number) {
  const half = duration / 2;
  gsap
    .timeline()
    .to(rig, { dolly: 0.16, flare: 1, duration: half, ease: "power2.in", overwrite: "auto" })
    .to(rig, { dolly: 0, flare: 0, duration: half * 1.5, ease: "power3.out" });
}
