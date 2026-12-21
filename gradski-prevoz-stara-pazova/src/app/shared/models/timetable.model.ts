import { DirectionCode } from '../constants/direction';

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
}

export interface BusStop {
  order: number;
  place: string;
  name: string;
}
