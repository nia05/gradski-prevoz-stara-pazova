import { Component, computed, model } from '@angular/core';

import { DayType } from '../../../core/bus-lines/bus-lines.model';
import { DAY_TABS } from './day-tabs.constants';

@Component({
  selector: 'app-day-tabs',
  templateUrl: './day-tabs.component.html',
  styleUrl: './day-tabs.component.scss'
})
export class DayTabsComponent {
  readonly selectedDayType = model.required<DayType>();

  protected readonly dayTabs = DAY_TABS;
  protected readonly selectedDayTabPosition = computed(
    () => this.dayTabs.findIndex(
      dayTab => dayTab.dayType === this.selectedDayType()
    )
  );

  protected selectDayType(dayType: DayType): void {
    this.selectedDayType.set(dayType);
  }
}
