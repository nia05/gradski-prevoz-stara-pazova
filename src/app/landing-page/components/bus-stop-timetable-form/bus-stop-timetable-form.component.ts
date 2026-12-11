import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import { BusLinesService } from '../../../core/bus-lines/bus-lines.service';
import { BusLine, BusStop, Direction, DirectionCode } from '../../../core/bus-lines/bus-lines.model';
import { DirectionToggleComponent } from '../../../shared/direction-toggle/direction-toggle.component';
import { getBusStopLink } from '../../../app.routes.links';
import { BusLineSelectComponent } from '../bus-line-select/bus-line-select.component';
import { BusStopSearchComponent } from '../bus-stop-search/bus-stop-search.component';

@Component({
  selector: 'app-bus-stop-timetable-form',
  imports: [BusLineSelectComponent, BusStopSearchComponent, DirectionToggleComponent],
  templateUrl: './bus-stop-timetable-form.component.html',
  styleUrl: './bus-stop-timetable-form.component.scss'
})
export class BusStopTimetableFormComponent {
  protected readonly busLines = inject(BusLinesService).busLines;
  private readonly router = inject(Router);

  protected readonly selectedBusLine = signal<BusLine | null>(null);
  protected readonly selectedDirection = signal<Direction | null>(null);
  protected readonly selectedBusStop = signal<BusStop | null>(null);

  protected readonly canChangeDirection = computed(
    () => (this.selectedBusLine()?.directions.length ?? 0) > 1
  );

  protected selectBusLine(busLine: BusLine): void {
    this.selectedBusLine.set(busLine);
    this.selectedDirection.set(busLine.directions.find(
      direction => direction.code === DirectionCode.A
    ) ?? null);
    this.selectedBusStop.set(null);
  }

  protected changeDirection(): void {
    const oppositeDirection = this.selectedBusLine()!.directions.find(
      direction => direction !== this.selectedDirection()
    )!;
    const selectedBusStop = this.selectedBusStop();
    const sameBusStopInOppositeDirection = oppositeDirection.busStops.find(
      busStop => busStop.name === selectedBusStop?.name && busStop.town === selectedBusStop?.town
    );
    this.selectedDirection.set(oppositeDirection);
    this.selectedBusStop.set(sameBusStopInOppositeDirection ?? null);
  }

  protected showDepartures(): void {
    this.router.navigate(getBusStopLink(this.selectedBusLine()!.number, this.selectedDirection()!.code, this.selectedBusStop()!.id));
  }
}
