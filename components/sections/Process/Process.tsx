import { steps } from "@/lib/content";
import { Step } from "./Step";
import styles from "./Process.module.scss";

export function Process() {
  return (
    <section id="process" className={styles.process} aria-labelledby="process-title">
      <h2 id="process-title" className={styles.srOnly}>
        Process
      </h2>
      <ol className={styles.steps}>
        {steps.map((step) => (
          <Step key={step.id} step={step} />
        ))}
      </ol>
    </section>
  );
}
