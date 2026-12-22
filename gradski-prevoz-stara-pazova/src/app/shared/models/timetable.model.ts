import { DirectionCode } from '../constants/direction';
import { DayType } from '../constants/day-type';

export interface Timetable {
  lines: Line[];
}

export interface Line {
  number: number;
  directions: Direction[];
}

export interface Direction {
  code: DirectionCode;
  stops: BusStop[];
  schedule: Record<DayType, Departure[]>;
}

export interface BusStop {
  order: number;
  place: string;
  name: string;
}

export interface Departure {
  times: (string | null)[];
}
