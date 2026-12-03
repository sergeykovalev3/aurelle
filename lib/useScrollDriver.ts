import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { createChoreography } from "./choreography";
import { rig } from "./rig";
import { smoothScroll } from "./smoothScroll";
import { bindStepScroll } from "./stepScroll";
import { useStore } from "./store";

export function useScrollDriver() {
  const detected = useStore((state) => state.detected);
  const webgl = useStore((state) => state.webgl);
  const reducedMotion = useStore((state) => state.reducedMotion);
  const revealed = useStore((state) => state.revealed);

  useEffect(() => {
    if (!detected) return;
    gsap.registerPlugin(ScrollTrigger);

    const lenis = reducedMotion ? null : new Lenis({ lerp: 0.09, virtualScroll: () => false });
    smoothScroll.lenis = lenis;
    if (!useStore.getState().revealed) lenis?.stop();
    lenis?.on("scroll", ScrollTrigger.update);
    const unbindSteps = lenis ? bindStepScroll(lenis) : null;

    const opaque = [...document.querySelectorAll("[data-opaque]")];
    const tick = (time: number) => {
      lenis?.raf(time * 1000);
      const store = useStore.getState();
      const active = Math.round(rig.carousel);
      if (active !== store.activeVariant) store.setActiveVariant(active);
      const covered = opaque.some((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= 0 && bounds.bottom >= window.innerHeight;
      });
      if (covered !== store.covered) store.setCovered(covered);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let timeline: gsap.core.Timeline | null = null;
    let layout = "";
    const rebuild = () => {
      const next = `${document.body.scrollHeight}x${window.innerHeight}`;
      if (!webgl || reducedMotion || next === layout || !document.getElementById("notes")) return;
      layout = next;
      timeline?.scrollTrigger?.kill();
      timeline?.kill();
      timeline = createChoreography();
    };
    const observer = new ResizeObserver(rebuild);
    observer.observe(document.body);
    window.addEventListener("resize", rebuild);

    return () => {
      gsap.ticker.remove(tick);
      unbindSteps?.();
      observer.disconnect();
      window.removeEventListener("resize", rebuild);
      timeline?.scrollTrigger?.kill();
      timeline?.kill();
      lenis?.destroy();
      smoothScroll.lenis = null;
    };
  }, [detected, webgl, reducedMotion]);

  useEffect(() => {
    document.documentElement.style.overflow = revealed ? "" : "hidden";
    if (revealed) smoothScroll.lenis?.start();
  }, [revealed]);
}
