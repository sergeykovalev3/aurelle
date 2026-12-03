"use client";

import { variants } from "@/lib/content";
import { useReveal } from "@/lib/useReveal";
import { useStore } from "@/lib/store";
import styles from "./Collection.module.scss";

export function Collection() {
  const active = useStore((state) => state.activeVariant);
  const section = useReveal<HTMLElement>(0.28);

  return (
    <section ref={section} id="collection" className={styles.collection} aria-labelledby="collection-title">
      <div className={styles.stage}>
        <h2 id="collection-title" className={styles.title}>
          The collection
        </h2>
        <p className={styles.count} aria-hidden="true">
          0{active + 1} — 0{variants.length}
        </p>
        <ul className={styles.names}>
          {variants.map((variant, index) => (
            <li key={variant.id} className={styles.name} data-active={active === index} aria-hidden={active !== index}>
              {variant.name}
            </li>
          ))}
        </ul>
        <div className={styles.details} aria-live="polite">
          {variants.map((variant, index) => (
            <p key={variant.id} className={styles.detail} data-active={active === index} aria-hidden={active !== index}>
              {variant.line} <span className={styles.price}>{variant.price}</span>
            </p>
          ))}
        </div>
      </div>
      <div className={styles.stops} aria-hidden="true">
        {variants.map((variant) => (
          <div key={variant.id} className={styles.stop} data-stop="" />
        ))}
      </div>
    </section>
  );
}
