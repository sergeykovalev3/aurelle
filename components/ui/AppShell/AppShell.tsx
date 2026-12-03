"use client";

import { useEffect, type ReactNode } from "react";
import { detectEnvironment } from "@/lib/environment";
import { useScrollDriver } from "@/lib/useScrollDriver";
import { useStore } from "@/lib/store";
import { SceneLoader } from "../../scene/SceneLoader";
import { Cursor } from "../Cursor";
import { Nav } from "../Nav";
import { Preloader } from "../Preloader";
import styles from "./AppShell.module.scss";

export function AppShell({ children }: { children: ReactNode }) {
  const detected = useStore((state) => state.detected);
  const webgl = useStore((state) => state.webgl);

  useEffect(() => {
    const environment = detectEnvironment();
    document.documentElement.dataset.static = String(!environment.webgl || environment.reducedMotion);
    useStore.getState().init(environment);
  }, []);

  useScrollDriver();

  return (
    <>
      <div className={styles.backdrop} aria-hidden="true" />
      {detected && webgl ? <SceneLoader /> : null}
      <Nav />
      <main id="top" className={styles.content}>
        {children}
      </main>
      <Preloader />
      <Cursor />
    </>
  );
}
