export const STEPS = {
  lineSelection: { number: 1, title: 'Izaberi liniju' },
  directionAndBusStop: { number: 2, title: 'Smer i stajalište' },
  busStop: { number: 2, title: 'Stajalište' },
} as const;

export type Step = (typeof STEPS)[keyof typeof STEPS];
