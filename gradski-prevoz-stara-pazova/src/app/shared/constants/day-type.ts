export enum DayType {
  Weekday = 'weekday',
  Saturday = 'saturday',
  Sunday = 'sunday',
}

export const DAY_TYPE_LABEL: Record<DayType, string> = {
  [DayType.Weekday]: 'Radni dan',
  [DayType.Saturday]: 'Subota',
  [DayType.Sunday]: 'Nedelja',
};
