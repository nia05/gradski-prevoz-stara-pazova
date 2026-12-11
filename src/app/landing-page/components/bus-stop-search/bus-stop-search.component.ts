import { Component, computed, input, model, signal } from '@angular/core';

import { BusStop } from '../../../core/bus-lines/bus-lines.model';
import { IconPath } from '../../../shared/icon-path.model';
import { HighlightedBusStopName } from './bus-stop-search.model';
import { BUS_STOP_NAME_CHARACTERS } from './bus-stop-search.constants';

@Component({
  selector: 'app-bus-stop-search',
  templateUrl: './bus-stop-search.component.html',
  styleUrl: './bus-stop-search.component.scss'
})
export class BusStopSearchComponent {
  readonly busLineNumber = input.required<number>();
  readonly busStops = input.required<BusStop[]>();
  readonly selectedBusStop = model.required<BusStop | null>();

  protected readonly iconPath = IconPath;
  protected readonly searchTerm = signal('');

  private readonly trimmedLowercaseSearchTerm = computed(
    () => this.searchTerm().trim().toLowerCase()
  );

  protected readonly matchingBusStops = computed(
    () => {
      const searchTerm = this.trimmedLowercaseSearchTerm();
      if (!searchTerm) {
        return [];
      }
      return this.busStops().filter(
        (busStop, index, busStops) => busStop.name.toLowerCase().includes(searchTerm) && busStops.findIndex(
          listedBusStop => listedBusStop.id === busStop.id
        ) === index
      );
    }
  );

  protected readonly hasInvalidCharacters = computed(
    () => !BUS_STOP_NAME_CHARACTERS.test(this.searchTerm())
  );

  protected readonly hasNoMatches = computed(
    () => this.trimmedLowercaseSearchTerm() !== '' && this.matchingBusStops().length === 0
  );

  protected highlightSearchTerm(busStopName: string): HighlightedBusStopName {
    const searchTerm = this.trimmedLowercaseSearchTerm();
    const matchStart = busStopName.toLowerCase().indexOf(searchTerm);
    const matchEnd = matchStart + searchTerm.length;
    return {
      before: busStopName.slice(0, matchStart),
      match: busStopName.slice(matchStart, matchEnd),
      after: busStopName.slice(matchEnd),
    };
  }

  protected updateSearchTerm(searchTerm: string): void {
    this.searchTerm.set(searchTerm);
  }

  protected selectBusStop(busStop: BusStop): void {
    this.searchTerm.set('');
    this.selectedBusStop.set(busStop);
  }

  protected clearBusStop(): void {
    this.searchTerm.set('');
    this.selectedBusStop.set(null);
  }
}
