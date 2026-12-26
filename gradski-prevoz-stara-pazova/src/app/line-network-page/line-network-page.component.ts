import { Component, computed, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TimetableService } from '../timetable/timetable.service';
import { AppHeaderComponent } from '../core/app-header/app-header.component';
import { NetworkMapComponent } from './network-map/network-map.component';
import { SelectedBusStopCardComponent } from './selected-bus-stop-card/selected-bus-stop-card.component';
import { ICONS } from '../shared/constants/icons';
import { HOME_PATH, LINE_NETWORK_PATH, ROUTE_PARAM } from '../shared/constants/route-paths';
import { BusStop, Line } from '../shared/models/timetable.model';
import { LineColorPipe } from '../shared/pipes/line-color.pipe';

@Component({
  selector: 'app-line-network-page',
  imports: [RouterLink, AppHeaderComponent, NetworkMapComponent, SelectedBusStopCardComponent, LineColorPipe],
  templateUrl: './line-network-page.component.html',
  styleUrl: './line-network-page.component.scss',
})
export class LineNetworkPageComponent {
  private readonly timetableService = inject(TimetableService);
  private readonly routeParams = toSignal(inject(ActivatedRoute).paramMap, { requireSync: true });

  readonly icons = ICONS;
  readonly homePath = HOME_PATH;
  readonly lineNetworkPath = LINE_NETWORK_PATH;
  readonly lines = this.timetableService.lines;
  readonly networkMap = this.timetableService.networkMap;

  private readonly lineNumber = computed(
    () => Number(this.routeParams().get(ROUTE_PARAM.lineId))
  );

  readonly selectedLine = computed(
    () => this.lines().find(
      (line: Line) => line.number === this.lineNumber()
    )
  );

  readonly selectedBusStop = linkedSignal<Line | undefined, BusStop | null>({
    source: this.selectedLine,
    computation: () => null
  });

  selectBusStop(busStopOrder: number): void {
    const busStop = this.selectedLine()?.directions[0].busStops.find(
      (busStop: BusStop) => busStop.order === busStopOrder
    );
    this.selectedBusStop.set(busStop ?? null);
  }

  clearSelectedBusStop(): void {
    this.selectedBusStop.set(null);
  }
}
