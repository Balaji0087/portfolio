export const prefersReducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

export const hasMouse = () =>
  matchMedia("(hover: hover) and (pointer: fine)").matches;
