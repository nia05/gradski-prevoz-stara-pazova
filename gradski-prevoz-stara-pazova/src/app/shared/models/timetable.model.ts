import { DayType } from '../constants/day-type';

export interface Timetable {
  lines: Line[];
  networkMap: NetworkMap;
  busStopDetails: BusStopDetails[];
}

export interface Line {
  number: number;
  title: string;
  subtitle?: string;
  isCircular: boolean;
  directions: Direction[];
  map: NetworkMap;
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

export interface NetworkMap {
  imageUrl: string;
  width: number;
  height: number;
  center: MapPoint;
  labels: MapLabel[];
  busStops?: MapBusStop[];
  lineBadges?: MapLineBadge[];
  settlements?: MapSettlement[];
}

interface MapPoint {
  x: number;
  y: number;
}

interface MapLabel extends MapPoint {
  text: string;
  isRiver?: boolean;
}

export interface MapBusStop extends MapPoint {
  busStopOrder: number;
  labelPosition: 'top' | 'right' | 'bottom' | 'left';
  isTerminus?: boolean;
}

interface MapLineBadge extends MapPoint {
  lineNumber: number;
}

interface MapSettlement {
  name: string;
  dot: MapPoint;
  label: MapPoint;
}

export interface BusStopDetails {
  place: string;
  name: string;
  street?: string;
  photoUrl?: string;
}
