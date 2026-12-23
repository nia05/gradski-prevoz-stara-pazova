import { Component, computed, input, linkedSignal, signal } from '@angular/core';
import { DAY_TABS, DayType } from '../../shared/constants/day-type';
import { ICONS } from '../../shared/constants/icons';
import { BusStop, DepartureHour } from '../../shared/models/timetable.model';
import { findFirstDepartureAfter } from '../../shared/utils/departure-times';

@Component({
  selector: 'app-departures-timetable',
  templateUrl: './departures-timetable.component.html',
  styleUrl: './departures-timetable.component.scss',
})
export class DeparturesTimetableComponent {
  readonly busStop = input.required<BusStop>();
  readonly todayDayType = input.required<DayType>();
  readonly currentTime = input.required<string>();

  readonly icons = ICONS;
  readonly dayTabs = DAY_TABS;

  readonly selectedDayType = linkedSignal(() => this.todayDayType());
  readonly isEarlierDeparturesListShown = signal(false);

  readonly isToday = computed(() => this.selectedDayType() === this.todayDayType());
  private readonly hours = computed(() => this.busStop().departureHours[this.selectedDayType()]);

  readonly nextDepartureTime = computed(() => {
    if (!this.isToday()) {
      return undefined;
    }
    return findFirstDepartureAfter(this.hours(), this.currentTime());
  });

  readonly hasNoMoreDeparturesToday = computed(() => this.isToday() && !this.nextDepartureTime());

  private readonly earlierHours = computed(() => {
    if (!this.isToday()) {
      return [];
    }
    const nextDepartureHour = this.nextDepartureTime()?.slice(0, 2);
    return this.hours().filter(
      (departureHour: DepartureHour) => !nextDepartureHour || departureHour.hour < nextDepartureHour
    );
  });

  readonly earlierDeparturesCount = computed(
    () => this.earlierHours().flatMap(
      (departureHour: DepartureHour) => departureHour.minutes
    ).length
  );

  readonly shownHours = computed(() => {
    if (this.isEarlierDeparturesListShown()) {
      return this.hours();
    }
    return this.hours().filter(
      (departureHour: DepartureHour) => !this.earlierHours().includes(departureHour)
    );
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
