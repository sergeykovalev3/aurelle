import type Lenis from "lenis";
import { playStepBurst } from "./stepBurst";

const DURATION = 1.4;
const EXTRA_PER_SCREEN = 0.35;
const QUIET_GAP = 180;
const SWIPE = 40;

const ease = (value: number) => (value < 0.5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2);

function readStops() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const centers = [...document.querySelectorAll<HTMLElement>("[data-stop]")].map((element) => {
    const { top, height } = element.getBoundingClientRect();
    return Math.min(max, Math.round(top + window.scrollY + (height - window.innerHeight) / 2));
  });
  const last = centers.at(-1) ?? 0;
  return max - last > window.innerHeight * 0.6 ? [0, ...centers, max] : [0, ...centers];
}

export function bindStepScroll(lenis: Lenis) {
  let isMoving = false;
  let lastTime = 0;
  let lastDelta = 0;
  let touchStart = 0;

  const go = (direction: number) => {
    if (isMoving || lenis.isStopped) return;
    const stops = readStops();
    const here = window.scrollY;
    const target =
      direction > 0 ? stops.find((stop) => stop > here + 8) : stops.findLast((stop) => stop < here - 8);
    if (target === undefined) return;
    isMoving = true;
    const screens = Math.abs(target - here) / window.innerHeight;
    const duration = DURATION + Math.max(0, screens - 1) * EXTRA_PER_SCREEN;
    playStepBurst(duration);
    lenis.scrollTo(target, {
      duration,
      easing: ease,
      lock: true,
      onComplete: () => {
        isMoving = false;
      },
    });
  };

  const onWheel = (event: WheelEvent) => {
    if (event.ctrlKey || lenis.isStopped) return;
    event.preventDefault();
    const size = Math.abs(event.deltaY);
    const isNewGesture = event.timeStamp - lastTime > QUIET_GAP || (size > 20 && size > lastDelta * 1.6);
    lastTime = event.timeStamp;
    lastDelta = size;
    if (isNewGesture && size > 2) go(Math.sign(event.deltaY));
  };

  const onKey = (event: KeyboardEvent) => {
    if (lenis.isStopped) return;
    if ((event.target as Element).closest("input, textarea, button, a")) return;
    const isDown = ["ArrowDown", "PageDown", " "].includes(event.key);
    if (!isDown && !["ArrowUp", "PageUp"].includes(event.key)) return;
    event.preventDefault();
    go(isDown ? 1 : -1);
  };

  const onTouchStart = (event: TouchEvent) => {
    touchStart = event.touches[0].clientY;
  };
  const onTouchMove = (event: TouchEvent) => {
    if (event.touches.length === 1 && !lenis.isStopped) event.preventDefault();
  };
  const onTouchEnd = (event: TouchEvent) => {
    const travel = touchStart - event.changedTouches[0].clientY;
    if (Math.abs(travel) > SWIPE) go(Math.sign(travel));
  };

  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("keydown", onKey);
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchmove", onTouchMove, { passive: false });
  window.addEventListener("touchend", onTouchEnd);

  return () => {
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("touchstart", onTouchStart);
    window.removeEventListener("touchmove", onTouchMove);
    window.removeEventListener("touchend", onTouchEnd);
  };
}
