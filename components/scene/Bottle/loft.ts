import { BufferGeometry, Float32BufferAttribute, Vector3 } from "three";

export type Ring = { radius: number; y: number; power: number; depth: number };

type Ripple = (theta: number, y: number) => number;

const shape = (value: number, power: number) => Math.sign(value) * Math.abs(value) ** (2 / power);

export function surfacePoint(ring: Ring, theta: number, offset = 0) {
  const radius = ring.radius + offset;
  return new Vector3(
    radius * shape(Math.sin(theta), ring.power),
    ring.y,
    radius * ring.depth * shape(Math.cos(theta), ring.power),
  );
}

function stitchSeam(geometry: BufferGeometry, columns: number, rows: number) {
  const normals = geometry.getAttribute("normal");
  const first = new Vector3();
  const last = new Vector3();
  for (let row = 0; row < rows; row += 1) {
    const end = (columns - 1) * rows + row;
    first.fromBufferAttribute(normals, row).add(last.fromBufferAttribute(normals, end)).normalize();
    normals.setXYZ(row, first.x, first.y, first.z);
    normals.setXYZ(end, first.x, first.y, first.z);
  }
}

export function loft(rings: Ring[], segments: number, ripple?: Ripple) {
  const positions: number[] = [];
  const indices: number[] = [];
  const rows = rings.length;
  for (let column = 0; column <= segments; column += 1) {
    const theta = -Math.PI + (column / segments) * Math.PI * 2;
    for (const ring of rings) {
      const offset = ripple && ring.radius > 0 ? ripple(theta, ring.y) : 0;
      positions.push(...surfacePoint(ring, theta, offset).toArray());
    }
  }
  for (let column = 0; column < segments; column += 1) {
    for (let row = 0; row < rows - 1; row += 1) {
      const a = row + column * rows;
      const b = a + rows;
      indices.push(a, b, a + 1, b + 1, a + 1, b);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  stitchSeam(geometry, segments + 1, rows);
  return geometry;
}
