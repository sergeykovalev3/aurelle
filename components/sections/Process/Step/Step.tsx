"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { steps } from "@/lib/content";
import styles from "./Step.module.scss";

export function Step({ step }: { step: (typeof steps)[number] }) {
  const root = useRef<HTMLLIElement>(null);
  const figure = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = root.current;
    const output = figure.current;
    if (!element || !output) return;
    const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const counter = { value: 0 };
    const count = (to: number) =>
      gsap.to(counter, {
        value: to,
        duration: isStill ? 0 : 1.8,
        ease: "power3.inOut",
        overwrite: true,
        onUpdate: () => {
          output.textContent = String(Math.round(counter.value));
        },
      });
    const observer = new IntersectionObserver(
      ([entry]) => {
        element.dataset.visible = String(entry.isIntersecting);
        count(entry.isIntersecting ? step.value : 0);
      },
      { threshold: 0.35, rootMargin: "-22% 0px -22% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      gsap.killTweensOf(counter);
    };
  }, [step.value]);

  return (
    <li ref={root} className={styles.step} data-stop="">
      <p className={styles.measure} aria-label={`${step.value} ${step.unit}`}>
        <span ref={figure} className={styles.figure} aria-hidden="true">
          {step.value}
        </span>
        <span className={styles.unit} aria-hidden="true">
          {step.unit}
        </span>
      </p>
      <span className={styles.rule} aria-hidden="true" />
      <h3 className={styles.name}>{step.name}</h3>
      <p className={styles.text}>{step.text}</p>
    </li>
  );
}
