import { CanvasTexture, SRGBColorSpace } from "three";

const SIZE = 512;

export function createFloorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const context = canvas.getContext("2d");
  if (context) {
    const pool = (radius: number, inner: string, outer: string) => {
      const gradient = context.createRadialGradient(SIZE / 2, SIZE / 2, 0, SIZE / 2, SIZE / 2, radius);
      gradient.addColorStop(0, inner);
      gradient.addColorStop(1, outer);
      context.fillStyle = gradient;
      context.fillRect(0, 0, SIZE, SIZE);
    };
    pool(SIZE / 2, "rgba(150, 104, 62, 0.55)", "rgba(150, 104, 62, 0)");
    pool(SIZE * 0.13, "rgba(0, 0, 0, 0.95)", "rgba(0, 0, 0, 0)");
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}
