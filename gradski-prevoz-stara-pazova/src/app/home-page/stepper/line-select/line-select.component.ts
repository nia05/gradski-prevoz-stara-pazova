import { Component, computed, inject, model, signal } from '@angular/core';
import { ICONS } from '../../../shared/constants/icons';
import { KEY } from '../../../shared/constants/keyboard';
import { TimetableService } from '../../../timetable/timetable.service';
import { Line } from '../../../shared/models/timetable.model';
import { LineColorPipe } from '../../../shared/pipes/line-color.pipe';
import { getNextOptionIndex, getPreviousOptionIndex, scrollOptionIntoView } from '../../../shared/utils/listbox-navigation';

@Component({
  selector: 'app-line-select',
  imports: [LineColorPipe],
  templateUrl: './line-select.component.html',
  styleUrl: './line-select.component.scss',
})
export class LineSelectComponent {
  readonly selectedLine = model<Line | null>(null);

  readonly icons = ICONS;
  readonly lines = inject(TimetableService).lines;
  readonly optionIdPrefix = 'line-option-';

  readonly isOptionListOpen = signal(false);
  readonly highlightedOptionIndex = signal(-1);

  readonly highlightedOptionId = computed(
    () => this.isOptionListOpen() && this.highlightedOptionIndex() >= 0 ? this.optionIdPrefix + this.highlightedOptionIndex() : null
  );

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

  keepButtonFocused(event: MouseEvent): void {
    event.preventDefault();
  }

  selectLine(line: Line): void {
    this.selectedLine.set(line);
    this.closeOptionList();
  }

  navigateLineOptionsWithKeyboard(event: KeyboardEvent): void {
    const highlightedIndex = this.highlightedOptionIndex();
    const optionCount = this.lines().length;
    switch (event.key) {
      case KEY.arrowDown:
        event.preventDefault();
        if (this.isOptionListOpen()) {
          this.highlightOption(getNextOptionIndex(highlightedIndex, optionCount));
        } else {
          this.openOptionList();
        }
        break;
      case KEY.arrowUp:
        event.preventDefault();
        if (this.isOptionListOpen()) {
          this.highlightOption(getPreviousOptionIndex(highlightedIndex, optionCount));
        } else {
          this.openOptionList();
        }
        break;
      case KEY.enter:
      case KEY.space:
        if (this.isOptionListOpen() && this.lines()[highlightedIndex]) {
          event.preventDefault();
          this.selectLine(this.lines()[highlightedIndex]);
        }
        break;
      case KEY.escape:
        this.closeOptionList();
        break;
    }
  }

  private openOptionList(): void {
    this.isOptionListOpen.set(true);
    const selectedLineIndex = this.lines().findIndex(
      (line: Line) => line === this.selectedLine()
    );
    this.highlightOption(selectedLineIndex);
  }

  private highlightOption(optionIndex: number): void {
    this.highlightedOptionIndex.set(optionIndex);
    scrollOptionIntoView(this.optionIdPrefix + optionIndex);
  }
}
