export const STEPS = {
  lineSelection: { number: 1 },
  directionAndBusStop: { number: 2 },
} as const;

export type Step = (typeof STEPS)[keyof typeof STEPS];
