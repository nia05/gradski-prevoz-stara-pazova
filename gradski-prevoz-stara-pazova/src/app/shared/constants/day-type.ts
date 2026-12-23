export enum DayType {
  Weekday = 'weekday',
  Saturday = 'saturday',
  Sunday = 'sunday',
}

export const DAY_TABS = [
  { dayType: DayType.Weekday, label: 'Radni dan' },
  { dayType: DayType.Saturday, label: 'Subota' },
  { dayType: DayType.Sunday, label: 'Nedelja' },
];
