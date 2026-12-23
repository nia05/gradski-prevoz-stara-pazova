import { DayType } from '../constants/day-type';
import { DepartureHour } from '../models/departure-hour.model';
import { NextDeparture } from '../models/next-departure.model';
import { getDayType, getNextDay } from './day-type';

export function findNextDeparture(
  departureTimesByDayType: Record<DayType, string[]>,
  now: Date
): NextDeparture | null {
  const currentTime = formatClockTime(now);
  const nextTimeToday = departureTimesByDayType[getDayType(now)].find(
    (time: string) => time > currentTime
  );
  if (nextTimeToday) {
    const minutesLeft = convertToMinutes(nextTimeToday) - convertToMinutes(currentTime);
    return {
      time: nextTimeToday,
      timeUntilDeparture: { hours: Math.floor(minutesLeft / 60), minutes: minutesLeft % 60 },
    };
  }
  const firstTimeTomorrow = departureTimesByDayType[getDayType(getNextDay(now))][0];
  return firstTimeTomorrow ? { time: firstTimeTomorrow, timeUntilDeparture: null } : null;
}

export function formatClockTime(date: Date): string {
  return date.toTimeString().slice(0, 5);
}

export function groupTimesByHour(
  times: string[],
  pastTimes: string[]
): DepartureHour[] {
  const departureHours: DepartureHour[] = [];
  for (const time of times) {
    const [hour, minutes] = time.split(':');
    const departureTime = { time, minutes, isPast: pastTimes.includes(time) };
    const lastDepartureHour = departureHours.at(-1);
    if (lastDepartureHour?.hour === hour) {
      lastDepartureHour.departureTimes.push(departureTime);
    } else {
      departureHours.push({ hour, departureTimes: [departureTime] });
    }
  }
  return departureHours;
}

export function getHour(time: string): string {
  return time.split(':')[0];
}

function convertToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}
