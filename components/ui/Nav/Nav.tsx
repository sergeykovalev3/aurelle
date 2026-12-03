"use client";

import styles from "./Nav.module.scss";

export function Nav() {
  return (
    <header className={styles.nav}>
      <a
        className={styles.logo}
        href="#top"
        data-cursor="hover"
        onClick={(event) => {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      >
        Aurelle
      </a>
    </header>
  );
}
