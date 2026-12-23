import { DayType } from '../constants/day-type';

const SATURDAY_INDEX = 6;
const SUNDAY_INDEX = 0;

export function getDayType(date: Date): DayType {
  switch (date.getDay()) {
    case SATURDAY_INDEX:
      return DayType.Saturday;
    case SUNDAY_INDEX:
      return DayType.Sunday;
    default:
      return DayType.Weekday;
  }
}

export function getNextDay(date: Date): Date {
  const nextDay = new Date(date);
  nextDay.setDate(date.getDate() + 1);
  return nextDay;
}
