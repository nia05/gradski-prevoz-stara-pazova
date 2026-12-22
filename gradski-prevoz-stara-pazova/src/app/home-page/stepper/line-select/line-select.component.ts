import { Component, computed, model, signal } from '@angular/core';
import { ICONS } from '../../../shared/constants/icons';
import { LINE_OPTIONS } from '../../../shared/constants/line-options';
import { LineOption } from '../../../shared/models/line-option.model';
import { createLineColor } from '../../../shared/utils/line-color';
import { getNextOptionIndex, getPreviousOptionIndex, scrollOptionIntoView } from '../../../shared/utils/listbox-navigation';

@Component({
  selector: 'app-line-select',
  templateUrl: './line-select.component.html',
  styleUrl: './line-select.component.scss',
})
export class LineSelectComponent {
  readonly selectedLine = model<LineOption | null>(null);

  readonly icons = ICONS;
  readonly lineOptions = LINE_OPTIONS;
  readonly createLineColor = createLineColor;

  readonly isOptionListOpen = signal(false);
  readonly highlightedOptionIndex = signal(-1);

  readonly highlightedOptionId = computed(() => {
    const highlightedIndex = this.highlightedOptionIndex();
    return this.isOptionListOpen() && highlightedIndex >= 0 ? this.createOptionId(highlightedIndex) : null;
  });

  createOptionId(optionIndex: number): string {
    return `line-option-${optionIndex}`;
  }

  toggleOptionList(): void {
    if (this.isOptionListOpen()) {
      this.closeOptionList();
    } else {
      this.openOptionList();
    }
  }

  closeOptionList(): void {
    this.isOptionListOpen.set(false);
  }

  selectLine(lineOption: LineOption): void {
    this.selectedLine.set(lineOption);
    this.closeOptionList();
  }

  navigateLineOptionsWithKeyboard(event: KeyboardEvent): void {
    const highlightedIndex = this.highlightedOptionIndex();
    const optionCount = this.lineOptions.length;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (this.isOptionListOpen()) {
          this.highlightOption(getNextOptionIndex(highlightedIndex, optionCount));
        } else {
          this.openOptionList();
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (this.isOptionListOpen()) {
          this.highlightOption(getPreviousOptionIndex(highlightedIndex, optionCount));
        } else {
          this.openOptionList();
        }
        break;
      case 'Enter':
      case ' ':
        if (this.isOptionListOpen() && highlightedIndex >= 0) {
          event.preventDefault();
          this.selectLine(this.lineOptions[highlightedIndex]);
        }
        break;
      case 'Escape':
        this.closeOptionList();
        break;
    }
  }

  private openOptionList(): void {
    this.isOptionListOpen.set(true);
    this.highlightOption(this.lineOptions.findIndex((lineOption) => lineOption === this.selectedLine()));
  }

  private highlightOption(optionIndex: number): void {
    this.highlightedOptionIndex.set(optionIndex);
    scrollOptionIntoView(this.createOptionId(optionIndex));
  }
}
