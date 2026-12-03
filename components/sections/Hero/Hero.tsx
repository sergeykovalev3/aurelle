"use client";

import { useStore } from "@/lib/store";
import styles from "./Hero.module.scss";

export function Hero() {
  const revealed = useStore((state) => state.revealed);

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.content} data-revealed={revealed}>
        <p className={styles.eyebrow}>N° 01</p>
        <h1 id="hero-title" className={styles.title} aria-label="Ambre, eau de parfum">
          <span className={styles.word} aria-hidden="true">
            {Array.from("Ambre", (letter, index) => (
              <span key={letter} className={styles.letter} style={{ animationDelay: `${1.1 + index * 0.11}s` }}>
                {letter}
              </span>
            ))}
          </span>
          <span className={styles.kind} aria-hidden="true">
            eau de parfum
          </span>
        </h1>
      </div>
    </section>
  );
}
