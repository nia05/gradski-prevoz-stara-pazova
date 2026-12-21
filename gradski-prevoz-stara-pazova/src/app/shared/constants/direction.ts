export const DIRECTION_CODE = {
  forward: 'A',
  reverse: 'B',
  circular: 'circular',
} as const;

export type DirectionCode = (typeof DIRECTION_CODE)[keyof typeof DIRECTION_CODE];

export const CIRCULAR_DIRECTION_LABEL = 'Kružna';
