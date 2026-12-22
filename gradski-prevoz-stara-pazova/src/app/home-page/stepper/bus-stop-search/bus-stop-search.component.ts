import { Component, computed, input, linkedSignal, model, signal } from '@angular/core';
import { ICONS } from '../../../shared/constants/icons';
import { BusStop } from '../../../shared/models/timetable.model';
import { getNextOptionIndex, getPreviousOptionIndex, scrollOptionIntoView } from '../../../shared/utils/listbox-navigation';
import { BusStopOption } from '../../../shared/models/bus-stop-option.model';
import { createBusStopOptions } from '../../../shared/utils/bus-stop-options';
import { CHARACTER_NOT_IN_BUS_STOP_NAMES } from '../../../shared/constants/bus-stop-name-characters';
import { SERBIAN_LATIN_LOCALE_ID } from '../../../shared/constants/locale';

@Component({
  selector: 'app-bus-stop-search',
  templateUrl: './bus-stop-search.component.html',
  styleUrl: './bus-stop-search.component.scss',
})
export class BusStopSearchComponent {
  readonly busStops = input.required<BusStop[]>();
  readonly selectedBusStop = model<BusStopOption | null>(null);

  readonly icons = ICONS;

  readonly suggestionIdPrefix = 'bus-stop-suggestion-';
  readonly searchText = linkedSignal({ source: this.busStops, computation: () => '' });
  readonly highlightedSuggestionIndex = signal(-1);
  readonly isInputFocused = signal(false);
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

  readonly trimmedSearchText = computed(() => this.searchText().trim());
  private readonly isSearchTextEntered = computed(() => this.trimmedSearchText() !== '');

  readonly hasCharacterNotInBusStopNames = computed(() => CHARACTER_NOT_IN_BUS_STOP_NAMES.test(this.searchText()));

  private readonly isSuggestionListOpen = computed(
    () =>
      this.isInputFocused() &&
      !this.hasCharacterNotInBusStopNames() &&
      this.isSearchTextEntered() &&
      !this.selectedBusStop() &&
      !this.isSuggestionListClosedWithEscape(),
  );

  readonly busStopSuggestions = computed(() => (this.isSuggestionListOpen() ? this.matchingBusStopOptions() : []));

  readonly hasNoMatchingBusStops = computed(
    () => this.isSuggestionListOpen() && this.matchingBusStopOptions().length === 0,
  );

  readonly isBusStopMissing = computed(
    () => !this.isInputFocused() && this.isSearchTextEntered() && !this.selectedBusStop(),
  );

  readonly isSearchTextInvalid = computed(() => this.hasCharacterNotInBusStopNames() || this.isBusStopMissing());

  readonly highlightedSuggestionId = computed(() => {
    const highlightedIndex = this.highlightedSuggestionIndex();
    return highlightedIndex >= 0 ? this.suggestionIdPrefix + highlightedIndex : null;
  });

  clearSearchText(busStopSearchInput: HTMLInputElement): void {
    this.updateSearchText('');
    busStopSearchInput.focus();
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
    this.searchText.set(busStopOption.name);
    this.setSelectedBusStop(busStopOption);
  }

  navigateBusStopSuggestionsWithKeyboard(event: KeyboardEvent): void {
    const busStopSuggestions = this.busStopSuggestions();
    if (!busStopSuggestions.length) {
      return;
    }
    const highlightedIndex = this.highlightedSuggestionIndex();
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.highlightSuggestion(getNextOptionIndex(highlightedIndex, busStopSuggestions.length));
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.highlightSuggestion(getPreviousOptionIndex(highlightedIndex, busStopSuggestions.length));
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
    scrollOptionIntoView(this.suggestionIdPrefix + suggestionIndex);
  }
}

function getSearchableNames(busStopOption: BusStopOption): string[] {
  return [busStopOption.name, busStopOption.description ?? ''].map(trimAndLowercase);
}

function trimAndLowercase(text: string): string {
  return text.trim().toLocaleLowerCase(SERBIAN_LATIN_LOCALE_ID);
}
