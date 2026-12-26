import { Component, ElementRef, afterNextRender, computed, inject, input, output, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TimetableService } from '../../timetable/timetable.service';
import { ICONS } from '../../shared/constants/icons';
import { DEPARTURES_PATH } from '../../shared/constants/route-paths';
import { BusStop, BusStopDetails, Direction, Line } from '../../shared/models/timetable.model';
import { LineColorPipe } from '../../shared/pipes/line-color.pipe';

@Component({
  selector: 'app-selected-bus-stop-card',
  imports: [RouterLink, LineColorPipe],
  templateUrl: './selected-bus-stop-card.component.html',
  styleUrl: './selected-bus-stop-card.component.scss',
})
export class SelectedBusStopCardComponent {
  private readonly timetableService = inject(TimetableService);

  constructor() {
    afterNextRender(() => this.dialog().nativeElement.showModal());
  }

  readonly line = input.required<Line>();
  readonly busStop = input.required<BusStop>();
  readonly closeCard = output();

  readonly icons = ICONS;

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  readonly isClosing = signal(false);

  readonly details = computed(
    () => this.timetableService.busStopDetails().find(
      (details: BusStopDetails) => this.isSameBusStop(details)
    )
  );

  readonly lineNumbers = computed(
    () => this.timetableService.lines()
      .filter(
        (line: Line) => line.directions.some(
          (direction: Direction) => direction.busStops.some(
            (busStop: BusStop) => this.isSameBusStop(busStop)
          )
        )
      )
      .map(
        (line: Line) => line.number
      )
  );

  readonly departuresLink = computed(() => ['/', DEPARTURES_PATH, this.line().number, this.line().directions[0].slug, this.busStop().order]);

  startClosing(): void {
    this.isClosing.set(true);
  }

  startClosingOnCancel(event: Event): void {
    event.preventDefault();
    this.startClosing();
  }

  startClosingOnBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) {
      this.startClosing();
    }
  }

  finishClosing(): void {
    if (this.isClosing()) {
      this.closeCard.emit();
    }
  }

  private isSameBusStop(busStop: BusStop | BusStopDetails): boolean {
    return busStop.place === this.busStop().place && busStop.name === this.busStop().name;
  }
}
