export interface Timetable {
  lines: Line[];
}

export interface Line {
  number: number;
  directions: Direction[];
}

export const DIRECTION_CODE = {
  forward: 'A',
  reverse: 'B',
  circular: 'circular',
} as const;

export type DirectionCode = (typeof DIRECTION_CODE)[keyof typeof DIRECTION_CODE];

export interface Direction {
  code: DirectionCode;
  stops: BusStop[];
}

export interface BusStop {
  order: number;
  place: string;
  name: string;
}
