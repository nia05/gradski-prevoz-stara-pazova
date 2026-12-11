export enum BusLineType {
  Suburban = 'suburban',
  Urban = 'urban',
}

export enum DirectionCode {
  A = 'A',
  B = 'B',
}

export enum DayType {
  Weekday = 'weekday',
  Saturday = 'saturday',
  Sunday = 'sunday',
}

export interface BusStop {
  id: string;
  town: string;
  name: string;
  address?: string;
  photo?: string;
  busLineNumbers: number[];
  towards?: string;
  km: number;
}

export interface Departure {
  number: number;
  times: (string | null)[];
}

export interface Timetable {
  weekday: Departure[];
  saturday: Departure[];
  sunday: Departure[];
}

export interface Direction {
  code: DirectionCode;
  from: string;
  to: string;
  towards: string;
  skippedBusStopIds: string[];
  routeChangeNewsId: number | null;
  mapId: string | null;
  busStops: BusStop[];
  timetable: Timetable;
  note?: string;
}

export interface BusLine {
  number: number;
  name: string;
  description: string | null;
  type: BusLineType;
  validFrom: string;
  registerNumber: number;
  directions: Direction[];
}

export interface BusLinesResponse {
  lines: BusLine[];
}
