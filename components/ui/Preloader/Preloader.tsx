"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { playIntro } from "@/lib/choreography";
import { useStore } from "@/lib/store";
import { Flacon } from "./Flacon";
import styles from "./Preloader.module.scss";

const MIN_DURATION = 2.4;
const WAIT_DURATION = 5;
const MIN_FINISH_DURATION = 0.9;
const EXIT_FALLBACK = 2200;

export function Preloader() {
  const detected = useStore((state) => state.detected);
  const ready = useStore((state) => state.ready);
  const reducedMotion = useStore((state) => state.reducedMotion);
  const [progress, setProgress] = useState(0);
  const [lifted, setLifted] = useState(false);
  const [gone, setGone] = useState(false);
  const counter = useRef({ value: 0 });
  const startedAt = useRef(0);

  useEffect(() => {
    if (!detected) return;
    startedAt.current = performance.now();
    const tween = gsap.to(counter.current, {
      value: 96,
      duration: WAIT_DURATION,
      ease: "power2.out",
      onUpdate: () => setProgress(Math.round(counter.current.value)),
    });
    return () => {
      tween.kill();
    };
  }, [detected]);

  useEffect(() => {
    if (!ready || !detected) return;
    const elapsed = (performance.now() - startedAt.current) / 1000;
    const tween = gsap.to(counter.current, {
      value: 100,
      duration: Math.max(MIN_FINISH_DURATION, MIN_DURATION - elapsed),
      overwrite: true,
      ease: "power1.out",
      onUpdate: () => setProgress(Math.round(counter.current.value)),
      onComplete: () => {
        setLifted(true);
        useStore.getState().setRevealed();
        playIntro(reducedMotion);
      },
    });
    return () => {
      tween.kill();
    };
  }, [ready, detected, reducedMotion]);

  useEffect(() => {
    if (!lifted) return;
    const fallback = window.setTimeout(() => setGone(true), EXIT_FALLBACK);
    return () => window.clearTimeout(fallback);
  }, [lifted]);

  if (gone) return null;

  return (
    <div
      className={styles.preloader}
      data-lifted={lifted}
      role="status"
      aria-live="polite"
      aria-label="Loading"
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && lifted) setGone(true);
      }}
    >
      <div className={styles.content}>
        <Flacon level={progress / 100} />
        <p className={styles.mark} aria-label="Aurelle">
          {Array.from("Aurelle", (letter, index) => (
            <span key={index} className={styles.letter} style={{ animationDelay: `${0.3 + index * 0.09}s` }} aria-hidden="true">
              {letter}
            </span>
          ))}
        </p>
        <p className={styles.count}>{progress}</p>
      </div>
    </div>
  );
}
