import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TimetableService } from '../timetable/timetable.service';
import { BusStopCardComponent } from './bus-stop-card/bus-stop-card.component';
import { DeparturesTimetableComponent } from './departures-timetable/departures-timetable.component';
import { ICONS } from '../shared/constants/icons';
import { DEPARTURES_PATH, ROUTE_PARAM } from '../shared/constants/route-paths';
import { CLOCK_REFRESH_INTERVAL_MS } from '../shared/constants/clock';
import { BusStop, Direction, Line } from '../shared/models/timetable.model';
import { getDayType } from '../shared/utils/day-type';
import { findNextDeparture, formatClockTime } from '../shared/utils/departure-times';

@Component({
  selector: 'app-departures-page',
  imports: [RouterLink, BusStopCardComponent, DeparturesTimetableComponent],
  templateUrl: './departures-page.component.html',
  styleUrl: './departures-page.component.scss',
})
export class DeparturesPageComponent {
  private readonly timetableService = inject(TimetableService);
  private readonly router = inject(Router);
  private readonly routeParams = toSignal(inject(ActivatedRoute).paramMap, { requireSync: true });

  constructor() {
    const clock = setInterval(() => this.now.set(new Date()), CLOCK_REFRESH_INTERVAL_MS);
    inject(DestroyRef).onDestroy(() => clearInterval(clock));
  }

  readonly icons = ICONS;

  private readonly now = signal(new Date());
  readonly currentTime = computed(() => formatClockTime(this.now()));
  readonly todayDayType = computed(() => getDayType(this.now()));

  private readonly lineNumber = computed(() => Number(this.routeParams().get(ROUTE_PARAM.lineId)));
  private readonly directionSlug = computed(() => this.routeParams().get(ROUTE_PARAM.direction));
  private readonly busStopOrder = computed(() => Number(this.routeParams().get(ROUTE_PARAM.busStopOrder)));

  readonly line = computed(() =>
    this.timetableService.lines().find(
      (line: Line) => line.number === this.lineNumber()
    )
  );

  private readonly direction = computed(() =>
    this.line()?.directions.find(
      (direction: Direction) => direction.slug === this.directionSlug()
    )
  );

  private readonly otherDirection = computed(() =>
    this.line()?.directions.find(
      (direction: Direction) => direction.slug !== this.directionSlug()
    )
  );

  readonly directionLabel = computed(() => (this.otherDirection() ? (this.direction()?.label ?? null) : null));

  readonly busStop = computed(() =>
    this.direction()?.busStops.find(
      (busStop: BusStop) => busStop.order === this.busStopOrder()
    )
  );

  readonly nextDeparture = computed(() => {
    const busStop = this.busStop();
    return busStop ? findNextDeparture(busStop.departureTimes, this.now()) : null;
  });

  switchDirection(): void {
    const otherDirection = this.otherDirection();
    const sameBusStop = otherDirection?.busStops.find(
      (busStop: BusStop) => busStop.place === this.busStop()?.place && busStop.name === this.busStop()?.name
    );

    if (otherDirection && sameBusStop) {
      this.router.navigate([DEPARTURES_PATH, this.lineNumber(), otherDirection.slug, sameBusStop.order]);
    } else {
      this.router.navigate(['/']);
    }
  }
}
