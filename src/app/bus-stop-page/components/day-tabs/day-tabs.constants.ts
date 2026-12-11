import { DayType } from '../../../core/bus-lines/bus-lines.model';
import { DayTab } from './day-tabs.model';

export const DAY_TABS: DayTab[] = [
  { dayType: DayType.Weekday, label: 'Radni dan' },
  { dayType: DayType.Saturday, label: 'Subota' },
  { dayType: DayType.Sunday, label: 'Nedelja' },
];
