import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LINE_NETWORK_PATH } from '../../shared/constants/route-paths';
import { LineOption } from '../../shared/models/line-option.model';
import { BusStopOption } from '../../shared/models/bus-stop-option.model';
import { NextDeparture } from '../../shared/models/next-departure.model';
import { LineColorPipe } from '../../shared/pipes/line-color.pipe';

@Component({
  selector: 'app-bus-stop-card',
  imports: [RouterLink, LineColorPipe],
  templateUrl: './bus-stop-card.component.html',
  styleUrl: './bus-stop-card.component.scss',
})
export class BusStopCardComponent {
  readonly lineOption = input.required<LineOption>();
  readonly busStopOption = input.required<BusStopOption>();
  readonly directionLabel = input.required<string | null>();
  readonly nextDeparture = input.required<NextDeparture | null>();
  readonly switchDirection = output();

  readonly lineNetworkPath = LINE_NETWORK_PATH;
}
