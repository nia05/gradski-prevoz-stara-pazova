import { DayType } from '../constants/day-type';

export interface Timetable {
  lines: Line[];
}

export interface Line {
  number: number;
  title: string;
  subtitle?: string;
  isCircular: boolean;
  directions: Direction[];
}

export interface Direction {
  label: string;
  slug: string;
  busStops: BusStop[];
}

export interface BusStop {
  order: number;
  place: string;
  name: string;
  description?: string;
  opposite: { directionSlug: string; order: number } | null;
  departureHours: Record<DayType, DepartureHour[]>;
}

export interface DepartureHour {
  hour: string;
  minutes: string[];
}
