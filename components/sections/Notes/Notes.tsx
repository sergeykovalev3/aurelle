"use client";

import { notes } from "@/lib/content";
import { useReveal } from "@/lib/useReveal";
import { NoteIcon } from "../../ui/NoteIcon";
import styles from "./Notes.module.scss";

function NoteCard({ index }: { index: number }) {
  const note = notes[index];
  const ref = useReveal<HTMLElement>(0.6, "-22% 0px 0px 0px");

  return (
    <div className={styles.slot} data-stop="" data-side={index % 2 === 0 ? "right" : "left"}>
      <article ref={ref} className={styles.card}>
        <NoteIcon note={note.id} />
        <p className={styles.layer}>{note.layer} note</p>
        <h3 className={styles.name}>{note.name}</h3>
        <p className={styles.text}>{note.text}</p>
      </article>
    </div>
  );
}

export function Notes() {
  return (
    <section id="notes" className={styles.notes} aria-labelledby="notes-title">
      <h2 id="notes-title" className={styles.srOnly}>
        Notes
      </h2>
      {notes.map((note, index) => (
        <NoteCard key={note.id} index={index} />
      ))}
    </section>
  );
}
