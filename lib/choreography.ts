import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Color } from "three";
import { notes, variants } from "./content";
import { rig } from "./rig";

const initial = { ...rig };

function colorOf(hex: string) {
  const color = new Color(hex);
  return { r: color.r, g: color.g, b: color.b };
}

function anchor(id: string, screens = 0) {
  const section = document.getElementById(id);
  return Math.max(0, (section?.offsetTop ?? 0) + screens * window.innerHeight);
}

export function createChoreography() {
  gsap.registerPlugin(ScrollTrigger);
  Object.assign(rig, { ...initial, intro: rig.intro });

  const end = document.documentElement.scrollHeight - window.innerHeight;
  const timeline = gsap.timeline({
    defaults: { ease: "none", immediateRender: false },
    scrollTrigger: { start: 0, end, scrub: 0.35 },
  });
  const move = (from: number, to: number, vars: gsap.TweenVars) =>
    timeline.to(rig, { ...vars, duration: Math.max(to - from, 1) }, from);

  const notesAt = (screens: number) => anchor("notes", screens);
  move(0, notesAt(0.6), {
    ...colorOf(notes[0].color),
    note: 1,
    tilt: 0,
    explode: 1,
    radius: 10,
    targetY: 1.35,
    shift: -0.2,
    elevation: 0.1,
    azimuth: -0.3,
  });
  move(notesAt(0.6), notesAt(1.6), {
    ...colorOf(notes[1].color),
    note: 2,
    radius: 8.8,
    targetY: 0.8,
    shift: 0.2,
    elevation: 0.15,
    azimuth: 0.25,
  });
  move(notesAt(1.6), notesAt(2.6), {
    ...colorOf(notes[2].color),
    note: 3,
    radius: 8.2,
    targetY: 0.35,
    shift: -0.2,
    elevation: 0.08,
    azimuth: -0.2,
  });

  if (!document.getElementById("process")) return timeline;

  const processAt = (screens: number) => anchor("process", screens);
  move(notesAt(2.6), processAt(0.2), {
    ...colorOf(variants[0].liquid),
    note: 4,
    explode: 0,
    radius: 5.4,
    targetY: -0.1,
    shift: 0.22,
    elevation: 0.22,
    azimuth: 0.35,
    waves: 3,
  });
  move(processAt(0.2), processAt(1.2), { radius: 4.3, targetY: -0.25, elevation: 0.16, azimuth: -0.1, waves: 3.8 });
  move(processAt(1.2), processAt(2.2), { radius: 6.6, targetY: 0.15, elevation: 0.1, azimuth: 0.2, waves: 1 });

  if (!document.getElementById("collection")) return timeline;

  const collectionAt = (screens: number) => anchor("collection", screens);
  move(processAt(2.2), collectionAt(0), {
    radius: 12.2,
    targetY: 0,
    elevation: 0.05,
    azimuth: 0,
    shift: 0,
    vShift: 0.11,
    waves: 1,
    lineup: 1,
  });
  [0, 1].forEach((from) => {
    timeline.fromTo(
      rig,
      { carousel: from },
      { carousel: from + 1, duration: collectionAt(from + 1) - collectionAt(from) },
      collectionAt(from),
    );
  });

  if (!document.getElementById("finale")) return timeline;

  move(collectionAt(2), anchor("finale"), { focus: 1, radius: 14.5, vShift: 0.22, bgMix: 1 });

  return timeline;
}

export function playIntro(reducedMotion: boolean) {
  if (reducedMotion) {
    rig.intro = 1;
    return;
  }
  Object.assign(rig, { assembly: 1, swing: -1.5, dolly: 0.75 });
  gsap
    .timeline()
    .to(rig, { intro: 1, duration: 2.4, ease: "power2.inOut" }, 0)
    .to(rig, { swing: 0, dolly: 0, duration: 3.8, ease: "expo.out" }, 0)
    .to(rig, { assembly: 0, duration: 2, ease: "expo.inOut" }, 0.7);
  gsap.fromTo(
    rig,
    { glint: 0 },
    { glint: Math.PI * 2, duration: 6, delay: 2.4, repeat: -1, repeatDelay: 9, ease: "sine.inOut" },
  );
}
