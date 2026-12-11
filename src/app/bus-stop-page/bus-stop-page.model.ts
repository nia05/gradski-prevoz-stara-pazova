import { DayType } from '../core/bus-lines/bus-lines.model';

export interface DayTab {
  dayType: DayType;
  label: string;
}

export interface HourDepartures {
  hour: string;
  times: string[];
}
