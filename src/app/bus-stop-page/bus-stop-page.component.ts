import { Component, ElementRef, computed, inject, input, numberAttribute, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { BusLinesService } from '../core/bus-lines/bus-lines.service';
import { DayType, DirectionCode } from '../core/bus-lines/bus-lines.model';
import { IconPath } from '../shared/icon-path.model';
import { HOME_LINK } from '../app.routes.constants';
import { getBusStopLink } from '../app.routes.links';
import { RouteLink } from '../app.routes.model';
import { BusStopCardComponent } from './components/bus-stop-card/bus-stop-card.component';
import { BusStopHeaderComponent } from './components/bus-stop-header/bus-stop-header.component';
import { DayTabsComponent } from './components/day-tabs/day-tabs.component';
import { DeparturesListComponent } from './components/departures-list/departures-list.component';
import { NextDeparture } from './bus-stop-page.model';
import { createMinuteClock, getDayType, getMinutesBetween, getTime, groupByHour } from './bus-stop-page.utils';

@Component({
  selector: 'app-bus-stop-page',
  imports: [RouterLink, BusStopHeaderComponent, DayTabsComponent, DeparturesListComponent, BusStopCardComponent],
  templateUrl: './bus-stop-page.component.html',
  styleUrl: './bus-stop-page.component.scss'
})
export class BusStopPageComponent {
  readonly busLineNumber = input.required({ transform: numberAttribute });
  readonly directionCode = input.required<DirectionCode>();
  readonly busStopId = input.required<string>();

  private readonly busLines = inject(BusLinesService).busLines;
  private readonly router = inject(Router);
  private readonly busStopDialog = viewChild.required<ElementRef<HTMLDialogElement>>('busStopDialog');

  protected readonly homeLink = HOME_LINK;
  protected readonly iconPath = IconPath;

  private readonly now = createMinuteClock();
  protected readonly currentTime = computed(
    () => getTime(this.now())
  );
  private readonly todayDayType = computed(
    () => getDayType(this.now())
  );
  protected readonly selectedDayType = signal(getDayType(new Date()));
  protected readonly isTodaySelected = computed(
    () => this.selectedDayType() === this.todayDayType()
  );

  private readonly busLine = computed(
    () => this.busLines().find(
      busLine => busLine.number === this.busLineNumber()
    )
  );
  protected readonly direction = computed(
    () => this.busLine()?.directions.find(
      direction => direction.code === this.directionCode()
    )
  );
  protected readonly busStop = computed(
    () => this.direction()?.busStops.find(
      busStop => busStop.id === this.busStopId()
    )
  );

  private readonly oppositeDirectionLink = computed(
    () => this.getOppositeDirectionLink()
  );
  protected readonly canChangeDirection = computed(
    () => this.oppositeDirectionLink() !== undefined
  );

  protected readonly nextDepartureTime = computed(
    () => this.getDepartureTimes(this.todayDayType()).find(
      time => time >= this.currentTime()
    )
  );
  protected readonly nextDeparture = computed(
    () => this.getNextDeparture()
  );
  protected readonly departuresByHour = computed(
    () => groupByHour(this.getDepartureTimes(this.selectedDayType()))
  );

  protected openBusStopCard(): void {
    this.busStopDialog().nativeElement.showModal();
  }

  protected closeBusStopCard(): void {
    this.busStopDialog().nativeElement.close();
  }

  protected changeDirection(): void {
    this.router.navigate(this.oppositeDirectionLink()!);
  }

  private getOppositeDirectionLink(): RouteLink | undefined {
    const busStop = this.busStop();
    const oppositeDirection = this.busLine()?.directions.find(
      direction => direction.code !== this.directionCode()
    );
    const sameBusStop = oppositeDirection?.busStops.find(
      oppositeBusStop => oppositeBusStop.name === busStop?.name && 
      oppositeBusStop.town === busStop?.town
    );
    if (!oppositeDirection || !sameBusStop) {
      return undefined;
    }
    return getBusStopLink(this.busLineNumber(), oppositeDirection.code, sameBusStop.id);
  }

  private getNextDeparture(): NextDeparture | undefined {
    const time = this.nextDepartureTime();
    if (!time) {
      return undefined;
    }
    return { time, minutesLeft: getMinutesBetween(this.currentTime(), time) };
  }

  private getDepartureTimes(dayType: DayType): string[] {
    const direction = this.direction()!;
    const busStopPosition = direction.busStops.findIndex(
      busStop => busStop.id === this.busStopId()
    );
    const times = direction.timetable[dayType].map(
      departure => departure.times[busStopPosition]
    );
    return times.filter(
      time => time !== null
    );
  }
}
