import { Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, timer } from 'rxjs';

import { DayType } from '../core/bus-lines/bus-lines.model';
import { HourDepartures } from './bus-stop-page.model';
import { MILLISECONDS_IN_MINUTE, MINUTES_IN_HOUR, SATURDAY_DAY_NUMBER, SUNDAY_DAY_NUMBER } from './bus-stop-page.constants';

export function createMinuteClock(): Signal<Date> {
  const millisecondsUntilNextMinute = MILLISECONDS_IN_MINUTE - Date.now() % MILLISECONDS_IN_MINUTE;
  const everyMinute = timer(millisecondsUntilNextMinute, MILLISECONDS_IN_MINUTE).pipe(map(() => new Date()));
  return toSignal(everyMinute, { initialValue: new Date() });
}

export function getDayType(date: Date): DayType {
  const dayNumber = date.getDay() || SUNDAY_DAY_NUMBER;
  switch (dayNumber) {
    case SUNDAY_DAY_NUMBER:
      return DayType.Sunday;
    case SATURDAY_DAY_NUMBER:
      return DayType.Saturday;
    default:
      return DayType.Weekday;
  }
}

export function getTime(date: Date): string {
  return date.toTimeString().slice(0, 5);
}

export function getMinutesBetween(fromTime: string, toTime: string): number {
  return toMinutes(toTime) - toMinutes(fromTime);
}

export function groupByHour(times: string[]): HourDepartures[] {
  const hours = [...new Set(times.map(
    time => time.slice(0, 2)
  ))];
  return hours.map(
    hour => ({
      hour,
      times: times.filter(
        time => time.startsWith(hour)
      ),
    })
  );
}

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':');
  return +hours * MINUTES_IN_HOUR + +minutes;
}
