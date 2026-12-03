import { useId } from "react";
import styles from "./Flacon.module.scss";

const EMPTY_LEVEL = 168;
const LIQUID_HEIGHT = 84;

const outlines = [
  "M42 4h36a4 4 0 0 1 4 4v32H38V8a4 4 0 0 1 4-4Z",
  "M46 43h28v9H46Z",
  "M51 52v12M69 52v12",
  "M24 64h72a12 12 0 0 1 12 12v90a10 10 0 0 1-10 10H22a10 10 0 0 1-10-10V76a12 12 0 0 1 12-12Z",
];

export function Flacon({ level }: { level: number }) {
  const id = useId();

  return (
    <svg className={styles.flacon} viewBox="0 0 120 180" aria-hidden="true">
      <defs>
        <clipPath id={`${id}-inside`}>
          <rect x="18" y="72" width="84" height="96" rx="6" />
        </clipPath>
        <linearGradient id={`${id}-amber`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0a942" />
          <stop offset="1" stopColor="#7a3f0c" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}-inside)`}>
        <g transform={`translate(0 ${EMPTY_LEVEL - level * LIQUID_HEIGHT})`}>
          <path
            className={styles.wave}
            fill={`url(#${id}-amber)`}
            d="M-84 0q21-7 42 0t42 0t42 0t42 0t42 0t42 0V110H-84Z"
          />
        </g>
      </g>
      {outlines.map((outline, index) => (
        <path key={outline} className={styles.outline} d={outline} pathLength={1} style={{ animationDelay: `${index * 0.15}s` }} />
      ))}
    </svg>
  );
}
