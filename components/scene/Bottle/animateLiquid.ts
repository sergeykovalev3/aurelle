import { Color, MathUtils, type BufferGeometry } from "three";
import { notes, variants } from "@/lib/content";
import { LIQUID_FILL, LIQUID_FLOOR } from "./profiles";

const palette = [variants[0].liquid, ...notes.map((note) => note.color), variants[0].liquid].map(
  (hex) => new Color(hex),
);
const mixed = new Color();

export type LiquidRest = { positions: Float32Array; shades: Float32Array };

export function captureRest(geometry: BufferGeometry): LiquidRest {
  return {
    positions: Float32Array.from(geometry.getAttribute("position").array),
    shades: Float32Array.from(geometry.getAttribute("color").array),
  };
}

export function animateLiquid(geometry: BufferGeometry, rest: LiquidRest, note: number, waves: number, time: number) {
  const position = geometry.getAttribute("position");
  const color = geometry.getAttribute("color");
  const step = Math.min(Math.floor(note), palette.length - 2);
  const spread = note - step;
  const slosh = Math.sin(Math.PI * spread) + (waves - 1) * 0.2;
  for (let index = 0; index < position.count; index += 1) {
    const x = rest.positions[index * 3];
    const y = rest.positions[index * 3 + 1];
    const z = rest.positions[index * 3 + 2];
    const height = (y - LIQUID_FLOOR) / (LIQUID_FILL - LIQUID_FLOOR);
    const surface = MathUtils.smoothstep(height, 0.75, 1);
    const wave = x * 0.11 * Math.sin(time * 2.4) + 0.025 * Math.sin(x * 6 + z * 5 + time * 4);
    position.setY(index, y + wave * surface * slosh);
    const swirl = 0.13 * Math.sin(x * 5 + time * 1.3) + 0.09 * Math.sin(z * 9 - time * 1.8);
    const front = spread * 1.7 - 0.35;
    const reached = 1 - MathUtils.smoothstep(height + swirl, front - 0.16, front + 0.16);
    mixed.lerpColors(palette[step], palette[step + 1], reached);
    color.setXYZ(
      index,
      mixed.r ** 0.7 * rest.shades[index * 3],
      mixed.g ** 0.7 * rest.shades[index * 3 + 1],
      mixed.b ** 0.7 * rest.shades[index * 3 + 2],
    );
  }
  position.needsUpdate = true;
  color.needsUpdate = true;
  geometry.computeVertexNormals();
}
