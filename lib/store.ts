import { create } from "zustand";

export type Quality = "high" | "low";

type Environment = { webgl: boolean; reducedMotion: boolean; quality: Quality };

type State = Environment & {
  detected: boolean;
  ready: boolean;
  revealed: boolean;
  activeVariant: number;
  covered: boolean;
  init: (environment: Environment) => void;
  setQuality: (quality: Quality) => void;
  setReady: () => void;
  setRevealed: () => void;
  setActiveVariant: (index: number) => void;
  setCovered: (covered: boolean) => void;
};

export const useStore = create<State>((set) => ({
  webgl: true,
  reducedMotion: false,
  quality: "high",
  detected: false,
  ready: false,
  revealed: false,
  activeVariant: 0,
  covered: false,
  init: (environment) => set({ ...environment, detected: true, ready: !environment.webgl }),
  setQuality: (quality) => set({ quality }),
  setReady: () => set({ ready: true }),
  setRevealed: () => set({ revealed: true }),
  setActiveVariant: (activeVariant) => set({ activeVariant }),
  setCovered: (covered) => set({ covered }),
}));
