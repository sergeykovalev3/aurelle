"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { smoothScroll } from "@/lib/smoothScroll";
import type { Topic } from "../topics";
import styles from "./Sheet.module.scss";

const EXIT_FALLBACK = 1100;

export function Sheet({ topic, onClosed }: { topic: Topic; onClosed: () => void }) {
  const [isOpen, setOpen] = useState(false);
  const closer = useRef<HTMLButtonElement>(null);
  const isLeaving = useRef(false);
  const fallback = useRef(0);

  const close = useCallback(() => {
    isLeaving.current = true;
    setOpen(false);
    window.clearTimeout(fallback.current);
    fallback.current = window.setTimeout(onClosed, EXIT_FALLBACK);
  }, [onClosed]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const background = [...document.querySelectorAll<HTMLElement>("main, header")];
    const frame = requestAnimationFrame(() => {
      setOpen(true);
      closer.current?.focus({ preventScroll: true });
    });
    background.forEach((element) => (element.inert = true));
    smoothScroll.lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(fallback.current);
      background.forEach((element) => (element.inert = false));
      document.documentElement.style.overflow = "";
      smoothScroll.lenis?.start();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  return createPortal(
    <div className={styles.layer} data-open={isOpen}>
      <div className={styles.backdrop} onClick={close} />
      <div
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget && isLeaving.current) onClosed();
        }}
      >
        <button ref={closer} type="button" className={styles.close} data-cursor="hover" onClick={close}>
          Close
        </button>
        <h2 id="sheet-title" className={styles.title}>
          {topic.title}
        </h2>
        <p className={styles.lead}>{topic.lead}</p>
        <ul className={styles.entries}>
          {topic.entries.map((entry, index) => (
            <li key={entry.head} className={styles.entry} style={{ transitionDelay: `${0.3 + index * 0.1}s` }}>
              <h3 className={styles.head}>{entry.head}</h3>
              <p className={styles.body}>{entry.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>,
    document.body,
  );
}
