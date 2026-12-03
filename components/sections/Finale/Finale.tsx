"use client";

import { useCallback, useId, useState, type FormEvent } from "react";
import { useReveal } from "@/lib/useReveal";
import { Sheet } from "./Sheet";
import { topics, type Topic } from "./topics";
import styles from "./Finale.module.scss";

export function Finale() {
  const content = useReveal<HTMLDivElement>(0.6);
  const inputId = useId();
  const [topic, setTopic] = useState<Topic | null>(null);
  const closeTopic = useCallback(() => setTopic(null), []);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "invalid" | "joined">("idle");

  const isJoined = status === "joined";

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setStatus(/^\S+@\S+\.\S+$/.test(email) ? "joined" : "invalid");
  };

  return (
    <section id="finale" className={styles.finale} aria-labelledby="finale-title" data-stop="">
      <div ref={content} className={styles.content}>
        <h2 id="finale-title" className={styles.title}>
          <span className={styles.first}>Keep one</span> <span className={styles.second}>aside</span>
        </h2>
        <div className={styles.swap} data-joined={isJoined}>
          <div className={styles.request} inert={isJoined}>
            <p className={styles.lead}>We write once, when the next 400 flacons are poured.</p>
            <form className={styles.form} onSubmit={onSubmit} noValidate>
              <label className={styles.srOnly} htmlFor={inputId}>
                Email address
              </label>
              <input
                id={inputId}
                className={styles.input}
                type="email"
                name="email"
                placeholder="Your email"
                autoComplete="email"
                value={email}
                aria-invalid={status === "invalid"}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setStatus("idle");
                }}
              />
              <button className={styles.send} type="submit" data-cursor="hover">
                Reserve
              </button>
            </form>
            <p className={styles.message} role="alert">
              {status === "invalid" && "Please check the email address."}
            </p>
          </div>
          <div className={styles.thanks} role="status">
            <span className={styles.seal} aria-hidden="true">
              A
            </span>
            <p className={styles.gratitude}>Merci. Your flacon is set aside.</p>
            <p className={styles.promise}>One letter will reach you when the batch is poured.</p>
          </div>
        </div>
      </div>
      <footer className={styles.footer}>
        <nav aria-label="Footer">
          <ul className={styles.links}>
            {topics.map((item) => (
              <li key={item.id}>
                <button type="button" aria-haspopup="dialog" data-cursor="hover" onClick={() => setTopic(item)}>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </footer>
      {topic ? <Sheet topic={topic} onClosed={closeTopic} /> : null}
    </section>
  );
}
