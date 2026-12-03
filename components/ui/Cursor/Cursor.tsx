"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./Cursor.module.scss";

const INTERACTIVE = "a, button, input, [data-cursor]";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = dot.current;
    if (!element || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const moveX = gsap.quickTo(element, "x", { duration: 0.35, ease: "power3" });
    const moveY = gsap.quickTo(element, "y", { duration: 0.35, ease: "power3" });

    const onMove = (event: PointerEvent) => {
      moveX(event.clientX);
      moveY(event.clientY);
      element.dataset.visible = "true";
      const target = event.target as Element | null;
      element.dataset.active = String(Boolean(target?.closest(INTERACTIVE)));
    };
    const onLeave = () => {
      element.dataset.visible = "false";
    };

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={dot} className={styles.cursor} aria-hidden="true" />;
}
