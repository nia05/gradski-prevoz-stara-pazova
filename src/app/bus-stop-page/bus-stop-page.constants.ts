import { DayType } from '../core/bus-lines/bus-lines.model';
import { DayTab } from './bus-stop-page.model';

export const DAY_TABS: DayTab[] = [
  { dayType: DayType.Weekday, label: 'Radni dan' },
  { dayType: DayType.Saturday, label: 'Subota' },
  { dayType: DayType.Sunday, label: 'Nedelja' },
];

export const SUNDAY_DAY_NUMBER = 0;
export const SATURDAY_DAY_NUMBER = 6;

export const MINUTES_IN_HOUR = 60;
export const MILLISECONDS_IN_MINUTE = 60_000;
