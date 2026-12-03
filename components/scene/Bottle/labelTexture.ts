import { CanvasTexture, SRGBColorSpace } from "three";

const WIDTH = 1024;
const HEIGHT = 660;

function serifFamily() {
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-cormorant").trim();
  return family ? `${family}, Georgia, serif` : "Georgia, serif";
}

function draw(canvas: HTMLCanvasElement, name: string) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const family = serifFamily();

  context.fillStyle = "#e9e2d5";
  context.fillRect(0, 0, WIDTH, HEIGHT);
  context.strokeStyle = "#a8873c";
  context.lineWidth = 3;
  context.strokeRect(36, 36, WIDTH - 72, HEIGHT - 72);

  context.fillStyle = "#1b1713";
  context.textAlign = "center";
  context.textBaseline = "middle";

  context.letterSpacing = "26px";
  context.font = `600 124px ${family}`;
  context.fillText("AURELLE", WIDTH / 2 + 13, 220);

  context.fillStyle = "#a8873c";
  context.fillRect(WIDTH / 2 - 60, 318, 120, 2);

  context.fillStyle = "#1b1713";
  context.letterSpacing = "12px";
  context.font = `500 60px ${family}`;
  context.fillText(name.toUpperCase(), WIDTH / 2 + 6, 405);

  context.letterSpacing = "8px";
  context.font = "500 26px sans-serif";
  context.fillText("EAU DE PARFUM  ·  50 ML", WIDTH / 2 + 4, 535);
}

export function createLabelTexture(name: string, onFontsReady: () => void) {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  draw(canvas, name);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;

  document.fonts.ready.then(() => {
    draw(canvas, name);
    texture.needsUpdate = true;
    onFontsReady();
  });

  return texture;
}
