import { Component, computed, input, linkedSignal, model, signal } from '@angular/core';
import { ICONS } from '../../../icons';
import { BusStop } from '../../../timetable/timetable.model';
import { BusStopOption, createBusStopOptions } from './bus-stop-option';

@Component({
  selector: 'app-bus-stop-search',
  templateUrl: './bus-stop-search.component.html',
  styleUrl: './bus-stop-search.component.scss',
})
export class BusStopSearchComponent {
  readonly busStops = input.required<BusStop[]>();
  readonly selectedBusStop = model<BusStopOption | null>(null);

  readonly icons = ICONS;

  readonly searchText = linkedSignal({ source: this.busStops, computation: () => '' });
  readonly highlightedSuggestionIndex = signal(-1);
  private readonly isSuggestionListClosedWithEscape = signal(false);

  private readonly busStopOptions = computed(() => createBusStopOptions(this.busStops()));

  private readonly matchingBusStopOptions = computed(() => {
    const searchText = trimAndLowercase(this.searchText());
    if (!searchText) {
      return [];
    }
    return this.busStopOptions().filter((busStopOption) =>
      getSearchableNames(busStopOption).some((name) => name.includes(searchText)),
    );
  });

  readonly busStopSuggestions = computed(() =>
    this.selectedBusStop() || this.isSuggestionListClosedWithEscape() ? [] : this.matchingBusStopOptions(),
  );

  readonly isSearchTextUnknownBusStop = computed(
    () => this.searchText().trim() !== '' && this.matchingBusStopOptions().length === 0,
  );

  readonly highlightedSuggestionId = computed(() => {
    const highlightedIndex = this.highlightedSuggestionIndex();
    return highlightedIndex >= 0 ? this.createSuggestionId(highlightedIndex) : null;
  });

  createSuggestionId(suggestionIndex: number): string {
    return `bus-stop-suggestion-${suggestionIndex}`;
  }

  updateSearchText(searchText: string): void {
    this.searchText.set(searchText);
    const exactName = trimAndLowercase(searchText);
    const exactMatches = this.matchingBusStopOptions().filter((busStopOption) =>
      getSearchableNames(busStopOption).includes(exactName),
    );
    this.setSelectedBusStop(exactMatches.length === 1 ? exactMatches[0] : null);
  }

  selectBusStop(busStopOption: BusStopOption): void {
    this.searchText.set(busStopOption.displayName);
    this.setSelectedBusStop(busStopOption);
  }

  navigateBusStopSuggestionsWithKeyboard(event: KeyboardEvent): void {
    const busStopSuggestions = this.busStopSuggestions();
    if (!busStopSuggestions.length) {
      return;
    }
    const highlightedIndex = this.highlightedSuggestionIndex();
    const lastIndex = busStopSuggestions.length - 1;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.highlightSuggestion(highlightedIndex < lastIndex ? highlightedIndex + 1 : 0);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.highlightSuggestion(highlightedIndex > 0 ? highlightedIndex - 1 : lastIndex);
        break;
      case 'Enter':
        if (highlightedIndex >= 0) {
          event.preventDefault();
          this.selectBusStop(busStopSuggestions[highlightedIndex]);
        }
        break;
      case 'Escape':
        this.isSuggestionListClosedWithEscape.set(true);
        this.highlightedSuggestionIndex.set(-1);
        break;
    }
  }

  private setSelectedBusStop(busStopOption: BusStopOption | null): void {
    this.selectedBusStop.set(busStopOption);
    this.highlightedSuggestionIndex.set(-1);
    this.isSuggestionListClosedWithEscape.set(false);
  }

  private highlightSuggestion(suggestionIndex: number): void {
    this.highlightedSuggestionIndex.set(suggestionIndex);
    document.getElementById(this.createSuggestionId(suggestionIndex))?.scrollIntoView({ block: 'nearest' });
  }
}

function getSearchableNames(busStopOption: BusStopOption): string[] {
  return [busStopOption.displayName, busStopOption.name].map(trimAndLowercase);
}

function trimAndLowercase(text: string): string {
  return text.trim().toLocaleLowerCase('sr');
}
