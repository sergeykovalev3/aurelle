import { BufferGeometry, Float32BufferAttribute, SplineCurve, Vector2 } from "three";
import { loft, surfacePoint, type Ring } from "./loft";

export const LIQUID_FILL = 1.58;
export const LIQUID_FLOOR = 0.38;
export const CAP_BASE_Y = 2.34;
export const BOTTLE_CENTER_Y = 1.55;

const BODY_POWER = 7;
const BODY_DEPTH = 0.52;
const LABEL_BOTTOM = 0.66;
const LABEL_TOP = 1.24;
const LABEL_HALF_WIDTH = 0.45;

type Spec = [radius: number, y: number, roundness: number];

function ring([radius, y, roundness]: Spec): Ring {
  return {
    radius,
    y,
    power: BODY_POWER + (2 - BODY_POWER) * roundness,
    depth: BODY_DEPTH + (1 - BODY_DEPTH) * roundness,
  };
}

function segment(specs: Spec[], divisions: number) {
  const outline = new SplineCurve(specs.map(([radius, y]) => new Vector2(radius, y)));
  return Array.from({ length: divisions + 1 }, (_, index) => {
    const at = index / divisions;
    const point = outline.getPoint(at);
    const scaled = at * (specs.length - 1);
    const low = Math.floor(scaled);
    const high = Math.min(low + 1, specs.length - 1);
    const roundness = specs[low][2] + (specs[high][2] - specs[low][2]) * (scaled - low);
    return ring([Math.max(point.x, 0), point.y, roundness]);
  });
}

export function createGlassGeometry() {
  const base = segment([[0, 0, 0], [0.55, 0, 0], [0.86, 0.01, 0], [0.93, 0.07, 0], [0.95, 0.18, 0]], 32);
  const wall = segment([[0.95, 0.18, 0], [0.95, 0.9, 0], [0.95, 1.62, 0]], 12);
  const shoulder = segment(
    [[0.95, 1.62, 0], [0.94, 1.8, 0], [0.88, 1.89, 0], [0.62, 1.93, 0.2], [0.34, 1.95, 0.9], [0.28, 2, 1], [0.28, 2.34, 1]],
    80,
  );
  const lip = [ring([0.22, 2.34, 1])];
  const inner = segment(
    [[0.22, 2.3, 1], [0.22, 2.01, 1], [0.45, 1.84, 0.5], [0.8, 1.72, 0], [0.85, 1.55, 0], [0.85, 0.95, 0], [0.85, 0.48, 0], [0.78, 0.36, 0], [0.5, 0.34, 0], [0, 0.34, 0]],
    70,
  );
  return loft([...base, ...wall, ...shoulder, ...lip, ...inner], 160);
}

export function createBaseGeometry() {
  const slab = segment([[0, 0.012, 0], [0.55, 0.012, 0], [0.86, 0.025, 0], [0.915, 0.09, 0], [0.925, 0.2, 0], [0.9, 0.31, 0], [0.8, 0.335, 0]], 40);
  return loft([...slab, ring([0.4, 0.338, 0]), ring([0, 0.338, 0])], 128);
}

export function createLiquidGeometry() {
  const floor = segment([[0, LIQUID_FLOOR, 0], [0.5, LIQUID_FLOOR, 0], [0.76, 0.4, 0], [0.82, 0.5, 0]], 24);
  const wall = segment([[0.82, 0.5, 0], [0.82, 1.05, 0], [0.82, LIQUID_FILL, 0]], 32);
  const top = Array.from({ length: 18 }, (_, index) => ring([0.82 * (1 - (index + 1) / 18), LIQUID_FILL, 0]));
  return shadeByHeight(loft([...floor, ...wall, ...top], 128));
}

function shadeByHeight(geometry: BufferGeometry) {
  const position = geometry.getAttribute("position");
  const colors = Array.from({ length: position.count }, (_, index) => {
    const height = (position.getY(index) - LIQUID_FLOOR) / (LIQUID_FILL - LIQUID_FLOOR);
    const side = Math.min(Math.abs(position.getX(index)) / 0.82, 1);
    const shade = 1 - 0.5 * height - 0.22 * side ** 3;
    return [shade, shade * (0.94 - 0.12 * height), shade * (0.9 - 0.2 * height)];
  });
  geometry.setAttribute("color", new Float32BufferAttribute(colors.flat(), 3));
  return geometry;
}

export function createLabelGeometry() {
  const columns = 48;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let column = 0; column <= columns; column += 1) {
    const across = column / columns;
    const x = (across - 0.5) * LABEL_HALF_WIDTH * 2;
    const theta = Math.asin(Math.sign(x) * Math.abs(x / 0.956) ** (BODY_POWER / 2));
    for (const [v, y] of [LABEL_BOTTOM, LABEL_TOP].entries()) {
      positions.push(...surfacePoint(ring([0.95, y, 0]), theta, 0.006).toArray());
      uvs.push(across, v);
    }
  }
  for (let column = 0; column < columns; column += 1) {
    const a = column * 2;
    indices.push(a, a + 2, a + 1, a + 3, a + 1, a + 2);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function createCapGeometry() {
  const round = (radius: number, y: number): Ring => ({ radius, y, power: 2, depth: 1 });
  const rings = [
    round(0, 0), round(0.44, 0), round(0.48, 0.008), round(0.495, 0.03),
    round(0.495, 0.3), round(0.495, 0.57), round(0.485, 0.595), round(0.45, 0.61), round(0, 0.61),
  ];
  return loft(rings, 128);
}
