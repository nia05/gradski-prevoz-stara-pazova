import { Component, computed, input, linkedSignal, model, signal } from '@angular/core';
import { ICONS } from '../../../shared/constants/icons';
import { KEY } from '../../../shared/constants/keyboard';
import { CHARACTER_NOT_IN_BUS_STOP_NAMES } from '../../../shared/constants/bus-stop-name-characters';
import { SERBIAN_LATIN_LOCALE_ID } from '../../../shared/constants/locale';
import { BusStop } from '../../../shared/models/timetable.model';
import { getNextOptionIndex, getPreviousOptionIndex, scrollOptionIntoView } from '../../../shared/utils/listbox-navigation';

@Component({
  selector: 'app-bus-stop-search',
  templateUrl: './bus-stop-search.component.html',
  styleUrl: './bus-stop-search.component.scss',
})
export class BusStopSearchComponent {
  readonly busStops = input.required<BusStop[]>();
  readonly selectedBusStop = model<BusStop | null>(null);

  readonly icons = ICONS;
  readonly suggestionIdPrefix = 'bus-stop-suggestion-';

  readonly searchText = linkedSignal({ source: this.busStops, computation: () => '' });
  readonly highlightedSuggestionIndex = signal(-1);
  private readonly isInputFocused = signal(false);
  private readonly isSuggestionListClosedWithEscape = signal(false);

  readonly trimmedSearchText = computed(() => this.searchText().trim());
  private readonly searchQuery = computed(() => normalizeName(this.searchText()));

  private readonly matchingBusStops = computed(() => {
    if (!this.searchQuery()) {
      return [];
    }
    return this.busStops().filter(
      (busStop: BusStop) => getNames(busStop).some(
        (name: string) => name.includes(this.searchQuery())
      )
    );
  });

  readonly hasCharacterNotInBusStopNames = computed(() => CHARACTER_NOT_IN_BUS_STOP_NAMES.test(this.searchText()));

  private readonly isSuggestionListOpen = computed(
    () =>
      this.isInputFocused() &&
      this.searchQuery() !== '' &&
      !this.selectedBusStop() &&
      !this.hasCharacterNotInBusStopNames() &&
      !this.isSuggestionListClosedWithEscape()
  );

  readonly busStopSuggestions = computed(() => (this.isSuggestionListOpen() ? this.matchingBusStops() : []));
  readonly hasNoMatchingBusStops = computed(() => this.isSuggestionListOpen() && this.matchingBusStops().length === 0);
  readonly isBusStopNotSelected = computed(() => !this.isInputFocused() && this.searchQuery() !== '' && !this.selectedBusStop());
  readonly isBusStopNotFound = computed(() => this.isBusStopNotSelected() && this.matchingBusStops().length === 0);
  readonly isSearchTextInvalid = computed(() => this.hasCharacterNotInBusStopNames() || this.isBusStopNotSelected());

  readonly highlightedSuggestionId = computed(
    () => this.highlightedSuggestionIndex() >= 0 ? this.suggestionIdPrefix + this.highlightedSuggestionIndex() : null
  );

  updateSearchText(searchText: string): void {
    this.searchText.set(searchText);
    const exactMatches = this.matchingBusStops().filter(
      (busStop: BusStop) => getNames(busStop).includes(this.searchQuery())
    );
    this.setSelectedBusStop(exactMatches.length === 1 ? exactMatches[0] : null);
  }

  setInputFocused(isFocused: boolean): void {
    this.isInputFocused.set(isFocused);
  }

  keepInputFocused(event: MouseEvent): void {
    event.preventDefault();
  }

  clearSearchText(busStopSearchInput: HTMLInputElement): void {
    this.updateSearchText('');
    busStopSearchInput.focus();
  }

  selectBusStop(busStop: BusStop): void {
    this.searchText.set(busStop.name);
    this.setSelectedBusStop(busStop);
  }

  navigateBusStopSuggestionsWithKeyboard(event: KeyboardEvent): void {
    const suggestions = this.busStopSuggestions();
    const highlightedIndex = this.highlightedSuggestionIndex();
    if (suggestions.length === 0) {
      return;
    }
    switch (event.key) {
      case KEY.arrowDown:
        event.preventDefault();
        this.highlightSuggestion(getNextOptionIndex(highlightedIndex, suggestions.length));
        break;
      case KEY.arrowUp:
        event.preventDefault();
        this.highlightSuggestion(getPreviousOptionIndex(highlightedIndex, suggestions.length));
        break;
      case KEY.enter:
        if (suggestions[highlightedIndex]) {
          event.preventDefault();
          this.selectBusStop(suggestions[highlightedIndex]);
        }
        break;
      case KEY.escape:
        this.isSuggestionListClosedWithEscape.set(true);
        this.highlightedSuggestionIndex.set(-1);
        break;
    }
  }

  private highlightSuggestion(suggestionIndex: number): void {
    this.highlightedSuggestionIndex.set(suggestionIndex);
    scrollOptionIntoView(this.suggestionIdPrefix + suggestionIndex);
  }

  private setSelectedBusStop(busStop: BusStop | null): void {
    this.selectedBusStop.set(busStop);
    this.highlightedSuggestionIndex.set(-1);
    this.isSuggestionListClosedWithEscape.set(false);
  }
}

function getNames(busStop: BusStop): string[] {
  return [busStop.name, busStop.description ?? ''].map(normalizeName);
}

function normalizeName(name: string): string {
  return name.trim().toLocaleLowerCase(SERBIAN_LATIN_LOCALE_ID);
}
