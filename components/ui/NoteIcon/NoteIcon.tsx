import styles from "./NoteIcon.module.scss";

const paths = {
  top: [
    "M24 8a16 16 0 1 1 0 32 16 16 0 0 1 0-32Z",
    "M24 11.500a12.5 12.5 0 1 1 0 25 12.5 12.5 0 0 1 0-25Z",
    "M24 11.500v25M11.500 24h25M15.200 15.200l17.600 17.600M32.800 15.200 15.200 32.800",
  ],
  heart: [
    "M24 25c-6-4-7-11 0-18 7 7 6 14 0 18Z",
    "M24 25c-3 5-11 6-15-3 6-5 13-3 15 3Zm0 0c3 5 11 6 15-3-6-5-13-3-15 3Z",
    "M24 25v17M24 37c-3-5-6-6-10-6 2 5 5 7 10 6Z",
  ],
  base: [
    "M24 6c7 10 12 16 12 23a12 12 0 0 1-24 0c0-7 5-13 12-23Z",
    "M18 29a6 6 0 0 0 6 6.500",
  ],
} as const;

export function NoteIcon({ note }: { note: keyof typeof paths }) {
  return (
    <svg className={styles.icon} viewBox="0 0 48 48" aria-hidden="true">
      {paths[note].map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}
