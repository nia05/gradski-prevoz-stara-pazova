import { DayType } from '../constants/day-type';
import { NextDeparture } from '../models/next-departure.model';
import { DepartureHour } from '../models/timetable.model';
import { getDayType, getNextDay } from './day-type';

export function findNextDeparture(
  departureHours: Record<DayType, DepartureHour[]>,
  now: Date
): NextDeparture | null {
  const currentTime = formatClockTime(now);
  const nextTimeToday = findFirstDepartureAfter(departureHours[getDayType(now)], currentTime);
  if (nextTimeToday) {
    const minutesLeft = convertToMinutes(nextTimeToday) - convertToMinutes(currentTime);
    return {
      time: nextTimeToday,
      timeUntilDeparture: { hours: Math.floor(minutesLeft / 60), minutes: minutesLeft % 60 },
    };
  }
  const firstHourTomorrow = departureHours[getDayType(getNextDay(now))][0];
  if (!firstHourTomorrow) {
    return null;
  }
  return { time: `${firstHourTomorrow.hour}:${firstHourTomorrow.minutes[0]}`, timeUntilDeparture: null };
}

export function findFirstDepartureAfter(
  departureHours: DepartureHour[],
  currentTime: string
): string | undefined {
  for (const departureHour of departureHours) {
    for (const minutes of departureHour.minutes) {
      const time = `${departureHour.hour}:${minutes}`;
      if (time > currentTime) {
        return time;
      }
    }
  }
  return undefined;
}

export function formatClockTime(date: Date): string {
  return date.toTimeString().slice(0, 5);
}

function convertToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}
