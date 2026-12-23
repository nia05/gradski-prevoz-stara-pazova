import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LINE_NETWORK_PATH } from '../../shared/constants/route-paths';
import { BusStop, Line } from '../../shared/models/timetable.model';
import { NextDeparture } from '../../shared/models/next-departure.model';
import { LineColorPipe } from '../../shared/pipes/line-color.pipe';

@Component({
  selector: 'app-bus-stop-card',
  imports: [RouterLink, LineColorPipe],
  templateUrl: './bus-stop-card.component.html',
  styleUrl: './bus-stop-card.component.scss',
})
export class BusStopCardComponent {
  readonly line = input.required<Line>();
  readonly busStop = input.required<BusStop>();
  readonly directionLabel = input.required<string | null>();
  readonly nextDeparture = input.required<NextDeparture | null>();
  readonly switchDirection = output();

  readonly lineNetworkPath = LINE_NETWORK_PATH;

  emitSwitchDirection(): void {
    this.switchDirection.emit();
  }
}
