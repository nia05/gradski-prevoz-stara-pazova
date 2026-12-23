import { Component, computed, input, linkedSignal, signal } from '@angular/core';
import { DAY_TABS, DayType } from '../../shared/constants/day-type';
import { ICONS } from '../../shared/constants/icons';
import { getHour, groupTimesByHour } from '../../shared/utils/departure-times';

@Component({
  selector: 'app-departures-timetable',
  templateUrl: './departures-timetable.component.html',
  styleUrl: './departures-timetable.component.scss',
})
export class DeparturesTimetableComponent {
  readonly departureTimesByDayType = input.required<Record<DayType, string[]>>();
  readonly todayDayType = input.required<DayType>();
  readonly currentTime = input.required<string>();

  readonly icons = ICONS;
  readonly dayTabs = DAY_TABS;

  readonly selectedDayType = linkedSignal(() => this.todayDayType());
  readonly isEarlierDeparturesListShown = signal(false);

  private readonly isToday = computed(() => this.selectedDayType() === this.todayDayType());
  private readonly times = computed(() => this.departureTimesByDayType()[this.selectedDayType()]);
  private readonly pastTimes = computed(() => {
    if (!this.isToday()) {
      return [];
    }
    return this.times().filter(
      (time: string) => time <= this.currentTime()
    );
  });

  readonly nextDepartureTime = computed(() => {
    if (!this.isToday()) {
      return undefined;
    }
    return this.times().find(
      (time: string) => time > this.currentTime()
    );
  });
  readonly hasNoMoreDeparturesToday = computed(() => this.isToday() && !this.nextDepartureTime());

  readonly earlierDepartureTimes = computed(() => {
    const nextDepartureTime = this.nextDepartureTime();
    if (!nextDepartureTime) {
      return this.pastTimes();
    }
    return this.pastTimes().filter(
      (time: string) => getHour(time) < getHour(nextDepartureTime)
    );
  });

  readonly departureHours = computed(() => {
    if (this.isEarlierDeparturesListShown()) {
      return groupTimesByHour(this.times(), this.pastTimes());
    }
    const shownTimes = this.times().filter(
      (time: string) => !this.earlierDepartureTimes().includes(time)
    );
    return groupTimesByHour(shownTimes, this.pastTimes());
  });

  selectDayType(dayType: DayType): void {
    this.selectedDayType.set(dayType);
    this.isEarlierDeparturesListShown.set(false);
  }

  toggleEarlierDeparturesList(): void {
    this.isEarlierDeparturesListShown.update(
      (isShown: boolean) => !isShown
    );
  }
}
