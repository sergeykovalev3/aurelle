import { Color } from "three";
import { variants } from "./content";

const start = new Color(variants[0].liquid);

export const rig = {
  intro: 0,
  assembly: 0,
  swing: 0,
  dolly: 0,
  glint: 0,
  flare: 0,
  azimuth: 0,
  elevation: 0.12,
  radius: 7.8,
  targetY: 0.1,
  shift: 0.22,
  vShift: 0,
  explode: 0,
  note: 0,
  waves: 1,
  carousel: 0,
  lineup: 0,
  focus: 0,
  bgMix: 0,
  tilt: 1,
  r: start.r,
  g: start.g,
  b: start.b,
};
