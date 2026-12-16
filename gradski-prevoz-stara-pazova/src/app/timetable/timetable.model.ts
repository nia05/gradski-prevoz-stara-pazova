export interface Timetable {
  lines: Line[];
}

export interface Line {
  number: number;
  directions: Direction[];
}

export type DirectionCode = 'A' | 'B' | 'circular';

export interface Direction {
  code: DirectionCode;
  stops: Stop[];
}

export interface Stop {
  place: string;
  name: string;
}
