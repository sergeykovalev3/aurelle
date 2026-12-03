import { Color, Vector2 } from "three";

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy * 2.0, 1.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uColor;
  uniform vec2 uCenter;
  uniform float uStrength;
  uniform float uAspect;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - uCenter) * vec2(uAspect, 1.0);
    float halo = exp(-dot(p, p) * 4.5);
    float core = exp(-dot(p * vec2(1.5, 1.1), p * vec2(1.5, 1.1)) * 16.0);
    float light = halo * 0.09 + core * 0.3;
    float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
    gl_FragColor = vec4(uBase + uColor * light * uStrength, 1.0);
    #include <colorspace_fragment>
    gl_FragColor.rgb += grain / 180.0;
  }
`;

export function createBackdropShader() {
  return {
    vertexShader,
    fragmentShader,
    uniforms: {
      uBase: { value: new Color() },
      uColor: { value: new Color() },
      uCenter: { value: new Vector2(0.5, 0.5) },
      uStrength: { value: 0 },
      uAspect: { value: 1 },
    },
  };
}
